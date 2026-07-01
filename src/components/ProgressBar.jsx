export default function ProgressBar({ tasks }) {
    const completedTasks = tasks.filter(t => t.status === "completed");

    const progress = Math.round((completedTasks.length / tasks.length) * 100);

    return (
        <div className="mt-8 p-5 bg-stone-50 border border-stone-200/80 rounded-2xl shadow-inner animate-fade-in">
            <div className="flex justify-between items-end mb-3">
                <h3 className="text-sm font-bold text-stone-700 uppercase tracking-wider">Your Current Progress</h3>
                <span className="text-lg font-black text-stone-800">{progress}%</span>
            </div>
            <div 
                role="progressbar" 
                aria-valuenow={completedTasks.length} 
                aria-valuemin="0" 
                aria-valuemax={tasks.length}
                className="w-full h-3 bg-stone-200 rounded-full overflow-hidden"
            >
                <div 
                    className="h-full bg-stone-800 transition-all duration-500 ease-out" 
                    style={{ width: `${progress}%` }}
                />
            </div>

            <p className="text-xs text-stone-500 mt-2 font-medium text-right">
                {completedTasks.length} of {tasks.length} tasks completed
            </p>
        </div>
    );
}