import React, { useState } from 'react';
import { PLATFORM_CATEGORIES, BANKS_HIERARCHY } from '../data/banksHierarchy';
import {
  CategoryCard,
  CardGrid,
  ConfirmationModal,
  BackButton
} from '../components/common/HierarchyComponents';
import { PageHeader, SectionCard } from '../components/common';

const PlatformProducts = () => {
  const [currentLevel, setCurrentLevel] = useState('categories'); // categories, subcategories, banks, services
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [navigationPath, setNavigationPath] = useState([]);
  const [confirmAction, setConfirmAction] = useState(null);

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setNavigationPath([{ name: category.name, id: category.id }]);
    setCurrentLevel('subcategories');
  };

  const selectSubCategory = (subCategory) => {
    setSelectedSubCategory(subCategory);
    setNavigationPath((prev) => [
      ...prev,
      { name: subCategory.name, id: subCategory.id },
    ]);
    setCurrentLevel('banks');
  };

  const goBack = () => {
    if (currentLevel === 'banks') {
      setCurrentLevel('subcategories');
      setNavigationPath((prev) => prev.slice(0, -1));
    } else if (currentLevel === 'subcategories') {
      setCurrentLevel('categories');
      setSelectedCategory(null);
      setNavigationPath([]);
    }
  };

  const handleDiscontinueService = (service) => {
    setConfirmAction({
      type: 'discontinueService',
      service,
      onConfirm: () => {
        console.log('Service discontinued:', service.name);
        setConfirmAction(null);
      },
    });
  };

  // Helper to get service details from bank
  const getServiceDetails = (bankId, serviceId) => {
    const bank = BANKS_HIERARCHY.find((b) => b.id === bankId);
    if (!bank) return null;

    for (const category of bank.categories) {
      for (const subCategory of category.subCategories) {
        const service = subCategory.services.find((s) => s.id === serviceId);
        if (service) return service;
      }
    }
    return null;
  };

  // Render Main Categories
  if (currentLevel === 'categories') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Platform Products"
          description="Explore all product categories available on FinBroker platform"
        />

        <CardGrid columns={2}>
          {PLATFORM_CATEGORIES.map((category) => (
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
                  label: 'Banks Offering',
                  value: new Set(
                    category.subCategories.flatMap((sc) =>
                      sc.banksOffering.map((b) => b.bankName)
                    )
                  ).size,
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
        <BackButton onClick={goBack} label="Back to Categories" />
        <PageHeader
          title={selectedCategory.name}
          description={selectedCategory.description}
        />

        <CardGrid columns={2}>
          {selectedCategory.subCategories.map((subCategory) => (
            <CategoryCard
              key={subCategory.id}
              title={subCategory.name}
              description={subCategory.description}
              metadata={[
                {
                  label: 'Banks Offering',
                  value: subCategory.banksOffering.length,
                },
                {
                  label: 'Total Users',
                  value: subCategory.banksOffering.reduce(
                    (sum, b) => sum + b.totalUsers,
                    0
                  ),
                },
              ]}
              onSelect={() => selectSubCategory(subCategory)}
            />
          ))}
        </CardGrid>
      </div>
    );
  }

  // Render Banks offering this service
  if (currentLevel === 'banks' && selectedSubCategory) {
    return (
      <div className="space-y-6">
        <BackButton onClick={goBack} label={`Back to ${selectedCategory.name}`} />
        <PageHeader
          title={selectedSubCategory.name}
          description={`Banks offering ${selectedSubCategory.name} on FinBroker`}
        />

        <CardGrid columns={2}>
          {selectedSubCategory.banksOffering.map((bankOffering) => (
            <div key={bankOffering.bankId}>
              <SectionCard>
                <div className="space-y-4">
                  {/* Bank Header */}
                  <div>
                    <h3 className="text-lg font-black text-slate-900">
                      {bankOffering.bankName}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`
                          inline-block px-3 py-1 rounded-full text-xs font-semibold
                          ${
                            bankOffering.status === 'active'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-red-100 text-red-700'
                          }
                        `}
                      >
                        {bankOffering.status.charAt(0).toUpperCase() +
                          bankOffering.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  {/* Bank Details */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Total Users
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {bankOffering.totalUsers.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">
                        Services
                      </p>
                      <p className="text-base font-black text-slate-900">
                        {bankOffering.services.length}
                      </p>
                    </div>
                  </div>

                  {/* Onboarding Date */}
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold">
                      Onboarding Date
                    </p>
                    <p className="text-sm text-slate-900">
                      {new Date(bankOffering.onboardingDate).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Services List */}
                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 font-semibold mb-3">
                      Services Offered:
                    </p>
                    {bankOffering.services.map((serviceId) => {
                      const service = getServiceDetails(bankOffering.bankId, serviceId);
                      if (!service) return null;
                      return (
                        <div
                          key={serviceId}
                          className="bg-slate-50 p-3 rounded-[12px] space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-semibold text-slate-900">
                              {service.name}
                            </h4>
                            <span
                              className={`
                                inline-block px-2 py-1 rounded text-xs font-semibold
                                ${
                                  service.status === 'active'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-red-100 text-red-700'
                                }
                              `}
                            >
                              {service.status === 'active' ? 'Active' : 'Discontinued'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">
                            {service.users.toLocaleString()} users
                          </p>
                          <button
                            onClick={() => handleDiscontinueService(service)}
                            className="w-full px-3 py-1 bg-red-50 text-red-600 text-xs font-semibold rounded-[8px] hover:bg-red-100 transition"
                          >
                            Discontinue
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </SectionCard>
            </div>
          ))}
        </CardGrid>
      </div>
    );
  }

  return null;
};

export default PlatformProducts;
