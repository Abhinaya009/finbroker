/**
 * ServicesContext - Global state management for Bank Services
 * Provides CRUD operations for service management and categories
 */

import { createContext, useContext, useState, useCallback } from 'react';
import { mockServices, SERVICE_CATEGORIES as DEFAULT_CATEGORIES } from '../data/servicesData';

const ServicesContext = createContext(null);

export const ServicesProvider = ({ children }) => {
  const [services, setServices] = useState(mockServices);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [selectedService, setSelectedService] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get all services
  const getAllServices = useCallback(() => {
    return services;
  }, [services]);

  // Get service by ID
  const getServiceById = useCallback(
    (id) => {
      return services.find((service) => service.id === id);
    },
    [services],
  );

  // Filter services by category
  const getServicesByCategory = useCallback(
    (category) => {
      if (category === 'ALL') return services;
      return services.filter((service) => service.category === category);
    },
    [services],
  );

  // Search services
  const searchServices = useCallback(
    (searchTerm, category = 'ALL') => {
      let filtered = services;

      // Filter by category first
      if (category !== 'ALL') {
        filtered = filtered.filter((service) => service.category === category);
      }

      // Then search
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(
          (service) =>
            service.serviceName.toLowerCase().includes(term) ||
            service.category.toLowerCase().includes(term) ||
            service.id.toLowerCase().includes(term),
        );
      }

      return filtered;
    },
    [services],
  );

  // Create new service
  const createService = useCallback((serviceData) => {
    const newService = {
      id: `SRV-${String(Date.now()).slice(-3)}`,
      ...serviceData,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      complaintsCount: 0,
      performance: {
        monthlyApplications: 0,
        averageTicketSize: serviceData.category === 'LOAN' ? 0 : 0,
        disbursementTime: 'Pending',
        defaultRate: 0,
        customerSatisfaction: 0,
      },
      features: serviceData.features || [],
      eligibility: serviceData.eligibility || {
        minAge: 18,
        maxAge: 65,
        minIncome: 0,
        minCreditScore: 0,
      },
    };

    setServices((prev) => [newService, ...prev]);
    return newService;
  }, []);

  // Update existing service
  const updateService = useCallback((id, updates) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === id
          ? {
              ...service,
              ...updates,
              lastUpdated: new Date().toISOString(),
            }
          : service,
      ),
    );
  }, []);

  // Delete service
  const deleteService = useCallback((id) => {
    setServices((prev) => prev.filter((service) => service.id !== id));
  }, []);

  // Toggle service status (LIVE <-> PAUSED)
  const toggleServiceStatus = useCallback((id) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === id
          ? {
              ...service,
              status: service.status === 'LIVE' ? 'PAUSED' : 'LIVE',
              lastUpdated: new Date().toISOString(),
            }
          : service,
      ),
    );
  }, []);

  // Deactivate service (archive - stops new onboarding, keeps existing users)
  const deactivateService = useCallback((id, reason = '') => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === id
          ? {
              ...service,
              status: 'INACTIVE',
              deactivatedAt: new Date().toISOString(),
              deactivationReason: reason,
              lastUpdated: new Date().toISOString(),
            }
          : service,
      ),
    );
    
    // Log audit trail
    console.log(`[AUDIT] Service ${id} deactivated at ${new Date().toISOString()}`, {
      reason,
      action: 'DEACTIVATE',
      reversible: true,
    });
  }, []);

  // Reactivate service (restore from inactive)
  const reactivateService = useCallback((id) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === id && service.status === 'INACTIVE'
          ? {
              ...service,
              status: 'LIVE',
              reactivatedAt: new Date().toISOString(),
              lastUpdated: new Date().toISOString(),
            }
          : service,
      ),
    );
    
    // Log audit trail
    console.log(`[AUDIT] Service ${id} reactivated at ${new Date().toISOString()}`, {
      action: 'REACTIVATE',
    });
  }, []);

  // Open service details drawer
  const openServiceDrawer = useCallback((service) => {
    setSelectedService(service);
    setIsDrawerOpen(true);
  }, []);

  // Close drawer
  const closeServiceDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    setTimeout(() => setSelectedService(null), 300); // Wait for animation
  }, []);

  // Open create service modal
  const openCreateModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  // Close create modal
  const closeCreateModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // Get statistics
  const getStatistics = useCallback(() => {
    const totalServices = services.length;
    const liveServices = services.filter((s) => s.status === 'LIVE').length;
    const pausedServices = services.filter((s) => s.status === 'PAUSED').length;
    const totalAdoption = services.reduce((sum, s) => sum + s.adoptionUsers, 0);
    const averageApprovalRate =
      services.reduce((sum, s) => sum + s.approvalRate, 0) / totalServices || 0;
    const totalComplaints = services.reduce((sum, s) => sum + s.complaintsCount, 0);

    return {
      totalServices,
      liveServices,
      pausedServices,
      totalAdoption,
      averageApprovalRate: Math.round(averageApprovalRate),
      totalComplaints,
    };
  }, [services]);

  // Get all categories
  const getAllCategories = useCallback(() => {
    return categories;
  }, [categories]);

  // Create new category
  const createCategory = useCallback((categoryData) => {
    const { key, config } = categoryData;
    
    setCategories((prev) => ({
      ...prev,
      [key]: config,
    }));
    
    return { key, config };
  }, []);

  // Update existing category
  const updateCategory = useCallback((key, config) => {
    setCategories((prev) => ({
      ...prev,
      [key]: config,
    }));
  }, []);

  // Delete category (only if no services use it)
  const deleteCategory = useCallback((key) => {
    const servicesInCategory = services.filter(s => s.category === key);
    if (servicesInCategory.length > 0) {
      return { success: false, message: 'Cannot delete category with existing services' };
    }
    
    setCategories((prev) => {
      const newCategories = { ...prev };
      delete newCategories[key];
      return newCategories;
    });
    
    return { success: true };
  }, [services]);

  const value = {
    // State
    services,
    categories,
    selectedService,
    isDrawerOpen,
    isModalOpen,

    // Service operations
    getAllServices,
    getServiceById,
    getServicesByCategory,
    searchServices,
    createService,
    updateService,
    deleteService,
    toggleServiceStatus,
    deactivateService,
    reactivateService,

    // Category operations
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,

    // UI operations
    openServiceDrawer,
    closeServiceDrawer,
    openCreateModal,
    closeCreateModal,

    // Statistics
    getStatistics,
  };

  return <ServicesContext.Provider value={value}>{children}</ServicesContext.Provider>;
};

export const useServices = () => {
  const context = useContext(ServicesContext);
  if (!context) {
    throw new Error('useServices must be used within ServicesProvider');
  }
  return context;
};
