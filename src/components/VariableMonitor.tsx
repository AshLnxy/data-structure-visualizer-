interface VariableMonitorProps {
  variables: Record<string, string | number>;
}

export default function VariableMonitor({ variables }: VariableMonitorProps) {
  const entries = Object.entries(variables);

  if (entries.length === 0) {
    return (
      <div className="bg-[#111827] rounded-xl border border-gray-800 p-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          变量监控
        </h3>
        <p className="text-xs text-gray-600 italic">等待执行...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#111827] rounded-xl border border-gray-800 p-4">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
        变量监控
      </h3>
      <div className="space-y-2">
        {entries.map(([key, value]) => (
          <div
            key={key}
            className="flex items-center justify-between px-3 py-2 bg-gray-900/60 rounded-lg"
          >
            <span className="text-xs font-mono text-purple-400">{key}</span>
            <span className="text-xs font-mono text-green-400 font-bold">
              {String(value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
