const ActivityFeed = ({ items }) => {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-slate-100 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">{item.title}</p>
            <span className="text-xs text-slate-400">{item.time}</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">{item.detail}</p>
        </div>
      ))}
    </div>
  );
};

export default ActivityFeed;
