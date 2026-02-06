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

const OnboardedBanks = () => {
  const [currentLevel, setCurrentLevel] = useState('banks'); // banks, categories, subcategories, services
  const [selectedBank, setSelectedBank] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [navigationPath, setNavigationPath] = useState([]);
  const [confirmAction, setConfirmAction] = useState(null);

  // Navigate to different levels
  const navigateToLevel = (level) => {
    setCurrentLevel(level);
  };

  const selectBank = (bank) => {
    setSelectedBank(bank);
    setNavigationPath([{ name: bank.name, id: bank.id }]);
    navigateToLevel('categories');
  };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setNavigationPath((prev) => [
      ...prev,
      { name: category.name, id: category.id },
    ]);
    navigateToLevel('subcategories');
  };

  const selectSubCategory = (subCategory) => {
    setSelectedSubCategory(subCategory);
    setNavigationPath((prev) => [
      ...prev,
      { name: subCategory.name, id: subCategory.id },
    ]);
    navigateToLevel('services');
  };

  const goBack = () => {
    if (currentLevel === 'services') {
      setCurrentLevel('subcategories');
      setNavigationPath((prev) => prev.slice(0, -1));
    } else if (currentLevel === 'subcategories') {
      setCurrentLevel('categories');
      setNavigationPath((prev) => prev.slice(0, -1));
    } else if (currentLevel === 'categories') {
      setCurrentLevel('banks');
      setSelectedBank(null);
      setNavigationPath([]);
    }
  };

  const handleDiscontinueService = (service) => {
    setConfirmAction({
      type: 'discontinueService',
      service,
      onConfirm: () => {
        // In real app, make API call here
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
                { label: 'Monthly Growth', value: `${bank.monthlyGrowth}%` },
                { label: 'Status', value: bank.status.charAt(0).toUpperCase() + bank.status.slice(1) },
              ]}
              onSelect={() => selectBank(bank)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Render Categories
  if (currentLevel === 'categories' && selectedBank) {
    return (
      <div className="space-y-6">
        <BackButton onClick={goBack} label="Back to Banks" />
        <PageHeader
          title={selectedBank.name}
          description={`Explore ${selectedBank.totalServices} services across ${selectedBank.categories.length} categories`}
        />

        <CardGrid columns={3}>
          {selectedBank.categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.name}
              description={category.description}
              icon={category.icon}
              metadata={[
                {
                  label: 'Sub-Categories',
                  value: category.subCategories.length,
                },
                {
                  label: 'Total Services',
                  value: category.subCategories.reduce(
                    (sum, sc) => sum + sc.services.length,
                    0
                  ),
                },
              ]}
              onSelect={() => selectCategory(category)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Render Sub-Categories
  if (currentLevel === 'subcategories' && selectedCategory) {
    return (
      <div className="space-y-6">
        <BackButton onClick={goBack} label={`Back to ${selectedBank.name}`} />
        <PageHeader
          title={selectedCategory.name}
          description={`Available at ${selectedBank.name}`}
        />

        <CardGrid columns={3}>
          {selectedCategory.subCategories.map((subCategory) => (
            <CategoryCard
              key={subCategory.id}
              title={subCategory.name}
              description={subCategory.description}
              metadata={[
                {
                  label: 'Services',
                  value: subCategory.services.length,
                },
                {
                  label: 'Total Users',
                  value: subCategory.services.reduce((sum, s) => sum + s.users, 0),
                },
              ]}
              onSelect={() => selectSubCategory(subCategory)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Render Services
  if (currentLevel === 'services' && selectedSubCategory) {
    return (
      <div className="space-y-6">
        <BackButton
          onClick={goBack}
          label={`Back to ${selectedCategory.name}`}
        />
        <PageHeader
          title={selectedSubCategory.name}
          description={`${selectedBank.name} • ${selectedSubCategory.description}`}
        />

        <CardGrid columns={2}>
          {selectedSubCategory.services.map((service) => (
            <SectionCard key={service.id}>
              <div className="space-y-4">
                {/* Service Header */}
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {service.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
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
