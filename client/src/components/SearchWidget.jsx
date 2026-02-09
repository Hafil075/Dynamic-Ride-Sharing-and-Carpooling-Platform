import React from 'react';
import { MapPin, Calendar, Search } from 'lucide-react';

const SearchWidget = () => {
    return (
        <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 max-w-md mx-auto lg:mx-0 transition-colors duration-300">
            <div className="space-y-2 p-2">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors" />
                    </div>
                    <input type="text" className="block w-full pl-10 pr-3 py-3 border-none rounded-xl bg-slate-50 dark:bg-slate-700 dark:text-white focus:bg-white dark:focus:bg-slate-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all font-medium placeholder:text-slate-400" placeholder="Leaving from..." />
                </div>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors" />
                    </div>
                    <input type="text" className="block w-full pl-10 pr-3 py-3 border-none rounded-xl bg-slate-50 dark:bg-slate-700 dark:text-white focus:bg-white dark:focus:bg-slate-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all font-medium placeholder:text-slate-400" placeholder="Going to..." />
                </div>
                <div className="flex gap-2">
                    <div className="relative group flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors" />
                        </div>
                        <input type="date" className="block w-full pl-10 pr-3 py-3 border-none rounded-xl bg-slate-50 dark:bg-slate-700 dark:text-white focus:bg-white dark:focus:bg-slate-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all font-medium text-slate-600 dark:text-slate-300" />
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-xl px-4 flex items-center justify-center transition-colors shadow-lg shadow-blue-200 dark:shadow-none">
                        <Search className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SearchWidget;
