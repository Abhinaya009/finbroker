import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

/**
 * BreadcrumbNavigation - Shows current path in drill-down hierarchy
 */
const BreadcrumbNavigation = ({ path, onNavigate }) => {
  return (
    <div className="flex items-center gap-2 mb-6 flex-wrap">
      <button
        onClick={() => onNavigate(0)}
        className="text-indigo-600 hover:text-indigo-700 font-semibold transition"
      >
        Home
      </button>
      {path.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <ChevronRight size={16} className="text-slate-400" />
          <button
            onClick={() => onNavigate(index + 1)}
            className="text-indigo-600 hover:text-indigo-700 font-semibold transition"
          >
            {item.name}
          </button>
        </div>
      ))}
    </div>
  );
};

/**
 * CategoryCard - Displays a clickable category/subcategory/service card
 */
const CategoryCard = ({
  title,
  description,
  icon,
  metadata,
  onSelect,
  actions,
  isClickable = true,
}) => {
  return (
    <div
      onClick={isClickable ? onSelect : undefined}
      className={`
        bg-white rounded-[24px] p-6 border border-slate-200 hover:border-indigo-400
        transition-all duration-200 ${isClickable ? 'cursor-pointer hover:shadow-lg' : ''}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {icon && <span className="text-3xl">{icon}</span>}
            <h3 className="text-lg font-black text-slate-900">{title}</h3>
          </div>
          {description && (
            <p className="text-sm text-slate-600">{description}</p>
          )}
        </div>
        {isClickable && (
          <ChevronRight size={20} className="text-slate-400 flex-shrink-0 mt-1" />
        )}
      </div>

      {/* Metadata */}
      {metadata && metadata.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
          {metadata.map((item, index) => (
            <div key={index}>
              <p className="text-xs text-slate-500 font-semibold">{item.label}</p>
              <p className="text-sm font-black text-slate-900">{item.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      {actions && actions.length > 0 && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                action.onClick();
              }}
              className={`
                flex-1 py-2 px-3 text-sm font-semibold rounded-[12px]
                transition-all duration-200
                ${
                  action.variant === 'danger'
                    ? 'bg-red-50 text-red-600 hover:bg-red-100'
                    : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                }
              `}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * CardGrid - Displays multiple cards in a responsive grid
 */
const CardGrid = ({ children, columns = 3 }) => {
  const gridClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }[columns] || 'grid-cols-3';

  return <div className={`grid ${gridClass} gap-4`}>{children}</div>;
};

/**
 * DataTable - Displays data in table format with actions
 */
const HierarchyTable = ({ columns, data, actions }) => {
  return (
    <div className="bg-white rounded-[24px] border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-6 py-4 text-left text-sm font-black text-slate-900"
                >
                  {col.label}
                </th>
              ))}
              {actions && actions.length > 0 && (
                <th className="px-6 py-4 text-left text-sm font-black text-slate-900">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-slate-100 hover:bg-slate-50 transition"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-6 py-4 text-sm text-slate-900">
                    {col.render
                      ? col.render(row[col.key], row)
                      : row[col.key]}
                  </td>
                ))}
                {actions && actions.length > 0 && (
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {actions.map((action, actionIndex) => (
                        <button
                          key={actionIndex}
                          onClick={() => action.onClick(row)}
                          className={`
                            px-3 py-1 text-xs font-semibold rounded-[8px]
                            transition-all duration-200
                            ${
                              action.variant === 'danger'
                                ? 'bg-red-50 text-red-600 hover:bg-red-100'
                                : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                            }
                          `}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/**
 * ConfirmationModal - Shows confirmation before destructive action
 */
const ConfirmationModal = ({ title, message, onConfirm, onCancel, isDangerous }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-[24px] p-8 max-w-md w-full mx-4">
        <h2 className="text-xl font-black text-slate-900 mb-2">{title}</h2>
        <p className="text-slate-600 mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 rounded-[12px] bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`
              flex-1 px-4 py-2 rounded-[12px] font-semibold transition
              ${
                isDangerous
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }
            `}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * BackButton - Navigate back in hierarchy
 */
const BackButton = ({ onClick, label = 'Back' }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 rounded-[12px] bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition mb-6"
    >
      <ChevronLeft size={16} />
      {label}
    </button>
  );
};

export {
  BreadcrumbNavigation,
  CategoryCard,
  CardGrid,
  HierarchyTable,
  ConfirmationModal,
  BackButton,
};
