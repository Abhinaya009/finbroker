import React, { useState } from 'react';
import { BANKS_HIERARCHY } from '../data/banksHierarchy';
import {
  BreadcrumbNavigation,
  CategoryCard,
  CardGrid,
  HierarchyTable,
  ConfirmationModal,
  BackButton,
} from '../components/common/HierarchyComponents';
import { PageHeader, SectionCard } from '../components/common';
import { Building2 } from 'lucide-react';

// TODO: ONBOARDED BANKS API INTEGRATION
// This page fetches and manages onboarded banks and their services
//
// 1. GET /api/banks/onboarded
//    Purpose: Fetch all onboarded banks with their products and services
//    Query Parameters: (optional) page, limit, status
//    Expected Response: Array<{
//      id: string,
//      name: string,
//      code: string,
//      logo: string,
//      status: 'active' | 'inactive',
//      joinDate: string,
//      totalUsers: number,
//      totalServices: number,
//      monthlyGrowth: number,
//      categories: Array<{
//        id: string,
//        name: string,
//        description: string,
//        icon: string,
//        subCategories: Array<{
//          id: string,
//          name: string,
//          description: string,
//          services: Array<{
//            id: string,
//            name: string,
//            status: string,
//            users: number,
//            interestRate?: string,
//            maxAmount?: string,
//            minCibil?: number,
//            minIncome?: string,
//            onboardingDate: string
//          }>
//        }>
//      }>
//    }>
//
// 2. PUT /api/banks/{bankId}/services/{serviceId}/discontinue
//    HTTP Method: PUT
//    Purpose: Discontinue a service offered by a bank
//    Request Body: { reason: string, discontinueDate: string }
//    Expected Response: { success: boolean, message: string }

const OnboardedBanks = () => {
  const [currentLevel, setCurrentLevel] = useState('banks'); // banks or services
  const [selectedBank, setSelectedBank] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const selectBank = (bank) => {
    setSelectedBank(bank);
    setCurrentLevel('services');
  };

  const goBack = () => {
    if (currentLevel === 'services') {
      setCurrentLevel('banks');
      setSelectedBank(null);
    }
  };

  // Get all services from a bank by flattening the hierarchy
  const getAllServicesFromBank = (bank) => {
    const services = [];
    bank.categories.forEach((category) => {
      category.subCategories.forEach((subCategory) => {
        subCategory.services.forEach((service) => {
          services.push({
            ...service,
            subCategoryName: subCategory.name,
            categoryName: category.name,
          });
        });
      });
    });
    return services;
  };

  const handleDiscontinueService = (service) => {
    // TODO: REPLACE WITH API CALL
    // HTTP Method: PUT
    // Endpoint: /api/banks/{selectedBank.id}/services/{service.id}/discontinue
    // Purpose: Discontinue a service offered by a bank
    // Request Body: { reason: string, discontinueDate: is String(ISO format) }
    // Expected Response: { success: boolean, message: string }
    // Sample API call (commented out):
    // const response = await fetch(`/api/banks/${selectedBank.id}/services/${service.id}/discontinue`, {
    //   method: 'PUT',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${localStorage.getItem('authToken')}`
    //   },
    //   body: JSON.stringify({
    //     reason: 'Service discontinued by administrator',
    //     discontinueDate: new Date().toISOString()
    //   })
    // });

    // MOCK: Show confirmation modal for discontinuing service
    setConfirmAction({
      type: 'discontinueService',
      service,
      onConfirm: () => {
        console.log('Service discontinued:', service.name);
        setConfirmAction(null);
      },
    });
  };

  // Render Banks List
  if (currentLevel === 'banks') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Onboarded Banks"
          description="Manage all banks registered with the FinBroker platform"
        />

        <CardGrid columns={3}>
          {BANKS_HIERARCHY.map((bank) => (
            <CategoryCard
              key={bank.id}
              title={bank.name}
              description={`${bank.code} • Joined ${bank.joinDate}`}
              icon={bank.logo}
              metadata={[
                { label: 'Total Users', value: bank.totalUsers.toLocaleString() },
                { label: 'Total Services', value: bank.totalServices },
                { label: 'Status', value: bank.status.charAt(0).toUpperCase() + bank.status.slice(1) },
              ]}
              onSelect={() => selectBank(bank)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Render All Services for Selected Bank
  if (currentLevel === 'services' && selectedBank) {
    const allServices = getAllServicesFromBank(selectedBank);
    return (
      <div className="space-y-6">
        <BackButton onClick={goBack} label="Back to Banks" />
        <PageHeader
          title={selectedBank.name}
          description={`All ${allServices.length} products and services`}
        />

        <CardGrid columns={2}>
          {allServices.map((service) => (
            <SectionCard key={service.id}>
              <div className="space-y-4">
                {/* Service Header */}
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {service.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 flex-wrap gap-y-2">
                    <span
                      className={`
                        inline-block px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          service.status === 'active'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }
                      `}
                    >
                      {service.status.charAt(0).toUpperCase() +
                        service.status.slice(1)}
                    </span>
                    <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                      {service.categoryName}
                    </span>
                    <span className="text-xs text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      {service.subCategoryName}
                    </span>
                  </div>
                </div>

                {/* Service Details */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">Users</p>
                    <p className="text-base font-black text-slate-900">
                      {service.users.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">
                      {service.interestRate
                        ? 'Interest Rate'
                        : service.maxLimit
                        ? 'Max Limit'
                        : 'Max Amount'}
                    </p>
                    <p className="text-base font-black text-slate-900">
                      {service.interestRate ||
                        service.maxLimit ||
                        service.maxAmount ||
                        'N/A'}
                    </p>
                  </div>
                  {service.minCibil && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Min CIBIL
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.minCibil}
                      </p>
                    </div>
                  )}
                  {service.minIncome && (
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Min Income
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {service.minIncome}
                      </p>
                    </div>
                  )}
                </div>

                {/* Onboarding Date */}
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold">
                    Onboarding Date
                  </p>
                  <p className="text-sm text-slate-900">
                    {new Date(service.onboardingDate).toLocaleDateString()}
                  </p>
                </div>

                {/* Actions */}
                <button
                  onClick={() => handleDiscontinueService(service)}
                  className="w-full mt-4 px-4 py-2 bg-red-50 text-red-600 font-semibold rounded-[12px] hover:bg-red-100 transition"
                >
                  Discontinue Service
                </button>
              </div>
            </SectionCard>
          ))}
        </CardGrid>
      </div>
    );
  }

  return null;
};

export default OnboardedBanks;
