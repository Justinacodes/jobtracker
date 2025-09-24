import React, { useState, useEffect } from 'react';
import { JobApplication, ApplicationStatus, AIFeature } from '../types';
import ApplicationList from './ApplicationList';
import ApplicationForm from './ApplicationForm';
import JobPrepToolkitModal from './JobPrepToolkitModal';
import Dashboard from './Dashboard';
import PlusIcon from './icons/PlusIcon';
import LogoutIcon from './icons/LogoutIcon';
import Button from './Button';
import { motion } from 'framer-motion';
import { useToasts } from '../hooks/useToasts';
import ConfirmationModal from './ConfirmationModal';
import SuggestionModal from './SuggestionModal';
import BriefcaseIcon from './icons/BriefcaseIcon';

interface MainAppProps {
  onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ onLogout }) => {
  const { addToast } = useToasts();
  
  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const savedApps = localStorage.getItem('jobApplications');
      return savedApps ? JSON.parse(savedApps) : [];
    } catch (error) {
      console.error("Could not parse job applications from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('jobApplications', JSON.stringify(applications));
    } catch (error) {
      console.error("Could not save job applications to localStorage", error);
    }
  }, [applications]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [applicationToEdit, setApplicationToEdit] = useState<JobApplication | null>(null);
  
  const [isPrepToolkitOpen, setIsPrepToolkitOpen] = useState(false);
  const [initialToolkitState, setInitialToolkitState] = useState<{ tool: AIFeature, jobDescription: string, role: string } | null>(null);

  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [applicationToDeleteId, setApplicationToDeleteId] = useState<string | null>(null);
  
  const [prepSuggestion, setPrepSuggestion] = useState<{ isOpen: boolean; application: JobApplication | null }>({ isOpen: false, application: null });

  const handleOpenForm = (app: JobApplication | null = null) => {
    setApplicationToEdit(app);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setApplicationToEdit(null);
  };

  const handleSaveApplication = async (app: JobApplication) => {
    const isEditing = applications.some(a => a.id === app.id);
    setApplications(prev => {
      let updatedApps;
      if (isEditing) {
        updatedApps = prev.map(a => a.id === app.id ? app : a);
      } else {
        updatedApps = [app, ...prev];
      }
      return updatedApps.sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime());
    });
    addToast({ message: `Application ${isEditing ? 'updated' : 'added'} successfully!`, type: 'success' });

    // Proactive suggestion for new "Applied" applications
    if (!isEditing && app.status === ApplicationStatus.Applied) {
      setPrepSuggestion({ isOpen: true, application: app });
    }
  };

  const handleDeleteRequest = (id: string) => {
    setApplicationToDeleteId(id);
    setIsDeleteModalOpen(true);
  };
  
  const handleConfirmDelete = () => {
    if (applicationToDeleteId) {
      setApplications(prev => prev.filter(a => a.id !== applicationToDeleteId));
      addToast({ message: 'Application deleted.', type: 'success' });
    }
    handleCancelDelete();
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
    setApplicationToDeleteId(null);
  };

  const handleAcceptPrepSuggestion = () => {
    if (prepSuggestion.application) {
      handleStartInterviewPrep(prepSuggestion.application);
    }
    setPrepSuggestion({ isOpen: false, application: null });
  };
  
  const handleDeclinePrepSuggestion = () => {
    setPrepSuggestion({ isOpen: false, application: null });
  };
  
  const handleStartInterviewPrep = (application: JobApplication) => {
    if (!application.jobDescription?.trim()) {
      addToast({
        type: 'error',
        message: 'Add a job description to generate interview questions.'
      });
      handleOpenForm(application); // Open the form to let them add it
      return;
    }
    setInitialToolkitState({
      tool: AIFeature.InterviewPrep,
      role: application.role,
      jobDescription: application.jobDescription,
    });
    setIsPrepToolkitOpen(true);
  };

  const handleCloseToolkit = () => {
    setIsPrepToolkitOpen(false);
    setInitialToolkitState(null); // Clear initial state on close
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 sm:p-6 lg:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <header className="relative flex flex-col items-center text-center mb-10">
          <button 
            onClick={() => setIsLogoutModalOpen(true)}
            className="absolute top-0 right-0 flex items-center gap-2 px-3 py-2 bg-white text-slate-600 rounded-lg hover:bg-slate-100 border border-slate-300 transition-colors text-sm"
            aria-label="Logout"
          >
            <LogoutIcon className="h-4 w-4" />
            <span>Logout</span>
          </button>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
            AI Job Tracker
          </h1>
          <p className="mt-2 text-lg text-slate-600">Welcome, Demo User! Streamline your job hunt.</p>
        </header>

        <main>
          <Dashboard applications={applications} />

          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-800">My Applications</h2>
            <div className="flex gap-3">
              <Button onClick={() => setIsPrepToolkitOpen(true)} variant="secondary">
                <BriefcaseIcon className="h-5 w-5 mr-2" />
                Job Prep Toolkit
              </Button>
              <Button onClick={() => handleOpenForm()}>
                <PlusIcon className="h-5 w-5 mr-1" />
                Add Application
              </Button>
            </div>
          </div>

          <ApplicationList
            applications={applications}
            onEdit={handleOpenForm}
            onDelete={handleDeleteRequest}
            onStartInterviewPrep={handleStartInterviewPrep}
          />
        </main>
      </div>

      <ApplicationForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSaveApplication}
        applicationToEdit={applicationToEdit}
      />
      
      <JobPrepToolkitModal 
        isOpen={isPrepToolkitOpen}
        onClose={handleCloseToolkit}
        initialState={initialToolkitState}
      />

      <ConfirmationModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={onLogout}
        title="Confirm Logout"
        message="Are you sure you want to log out?"
        confirmText="Logout"
      />

      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Confirm Deletion"
        message="Are you sure you want to permanently delete this application? This action cannot be undone."
        confirmText="Delete"
      />

      <SuggestionModal
        isOpen={prepSuggestion.isOpen}
        onClose={handleDeclinePrepSuggestion}
        onConfirm={handleAcceptPrepSuggestion}
        title="Get Prepared!"
        message="Application added! A great next step is preparing for the interview. Would you like to generate potential questions now?"
        confirmText="Prepare Now"
        cancelText="Maybe Later"
      />
    </motion.div>
  );
};

export default MainApp;