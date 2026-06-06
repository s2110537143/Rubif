import React, { useState } from 'react';
import { Search, FileText, Download, Briefcase, Plus, BookOpen, Clock } from 'lucide-react';
import { ResourceItem } from '../types';

interface ResourcesViewProps {
  resources: ResourceItem[];
  onDownloadResource: (id: string) => void;
  onAddResource: (res: Omit<ResourceItem, 'id' | 'downloadCount' | 'uploadedAt'>) => void;
}

export default function ResourcesView({ resources, onDownloadResource, onAddResource }: ResourcesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ResourceItem['category']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Form state for adding simulated notes
  const [showAddModal, setShowAddModal] = useState(false);
  const [newRes, setNewRes] = useState({
    title: '',
    subject: '',
    category: 'Banking Notes' as ResourceItem['category'],
    fileType: 'PDF' as ResourceItem['fileType'],
  });

  const categories: ResourceItem['category'][] = [
    'Banking Notes',
    'Insurance Notes',
    'Research Papers',
    'Internship Banks',
    'Job Circulars'
  ];

  const filteredResources = resources.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDownloadClick = (id: string, title: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      onDownloadResource(id);
      setDownloadingId(null);
      alert(`Resource "${title}" downloaded successfully (simulated storage retrieval).`);
    }, 1500);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRes.title || !newRes.subject) {
      alert('Please fill out titles and descriptions.');
      return;
    }
    onAddResource({
      title: newRes.title,
      subject: newRes.subject,
      category: newRes.category,
      fileType: newRes.fileType,
      url: '#'
    });
    setNewRes({
      title: '',
      subject: '',
      category: 'Banking Notes',
      fileType: 'PDF'
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-12 py-4">
      {/* Page Heading */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4 max-w-2xl">
          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-105 px-3 py-1 rounded-full uppercase tracking-wider">
            Academic repository & Career Desk
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 font-display uppercase leading-none">Academic Books & Career Resources</h2>
          <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
            Directly browse notes for commercial banking policies, life insurance analytics, past examination guidelines, and verified internship recruitment preparation materials.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-sm transition shrink-0 flex items-center gap-1.5 cursor-pointer animate-none uppercase tracking-wider"
        >
          <Plus className="h-4 w-4" /> Upload Material
        </button>
      </section>

      {/* Categories select tabs & search control */}
      <section className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-3xl shadow-xs">
        <div className="flex gap-1.5 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-wider shrink-0 transition cursor-pointer ${
              selectedCategory === 'all' 
                ? 'bg-slate-905 bg-slate-900 text-white shadow-xs' 
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Resources
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-wider shrink-0 transition cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-slate-905 bg-slate-900 text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search material or code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500 transition animate-none"
          />
        </div>
      </section>

      {/* Directory Grid */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((item) => (
          <div 
            key={item.id} 
            className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:shadow-sm transition"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold bg-slate-100 border border-slate-150 text-slate-700 px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  {item.fileType} file
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1 font-mono">
                  <Clock className="h-3.5 w-3.5 text-slate-300" /> {item.uploadedAt}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-base font-extrabold text-slate-900 hover:text-blue-600 transition leading-snug line-clamp-2 tracking-tight font-display">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-xs font-semibold font-sans">{item.subject}</p>
                <p className="text-blue-600 text-[10px] uppercase font-extrabold tracking-widest">{item.category}</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-150 flex items-center justify-between mt-6">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">{item.downloadCount} downloads</span>
              
              <button
                type="button"
                onClick={() => handleDownloadClick(item.id, item.title)}
                disabled={downloadingId === item.id}
                className="px-4 py-1.5 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-105 rounded-full transition flex items-center gap-1 cursor-pointer uppercase tracking-wider"
              >
                {downloadingId === item.id ? (
                  <>Retrieving...</>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" /> Acquire
                  </>
                )}
              </button>
            </div>
          </div>
        ))}

        {filteredResources.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-500 text-sm font-semibold uppercase tracking-wider font-mono">
            No files or career logs found in this section.
          </div>
        )}
      </section>

      {/* Simulated Upload Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-150 flex justify-between items-center">
              <h4 className="text-lg font-extrabold text-slate-950 uppercase tracking-tight">Library Upload Panel</h4>
              <button 
                type="button"
                onClick={() => setShowAddModal(false)} 
                className="text-slate-400 hover:text-slate-705 font-bold text-lg cursor-pointer h-8 w-8 flex items-center justify-center"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label htmlFor="materialTitle" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Material Title</label>
                <input
                  id="materialTitle"
                  type="text"
                  placeholder="e.g. Past Year Life Insurance Exam Questions"
                  value={newRes.title}
                  onChange={(e) => setNewRes({ ...newRes, title: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="materialSubject" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Course Subject / Tags</label>
                <input
                  id="materialSubject"
                  type="text"
                  placeholder="e.g. Life Insurance (BI-401)"
                  value={newRes.subject}
                  onChange={(e) => setNewRes({ ...newRes, subject: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="materialCategory" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Category</label>
                  <select
                    id="materialCategory"
                    value={newRes.category}
                    onChange={(e) => setNewRes({ ...newRes, category: e.target.value as any })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-extrabold focus:outline-hidden focus:border-blue-600"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="materialType" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Format</label>
                  <select
                    id="materialType"
                    value={newRes.fileType}
                    onChange={(e) => setNewRes({ ...newRes, fileType: e.target.value as any })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-extrabold focus:outline-hidden focus:border-blue-600"
                  >
                    <option value="PDF">PDF eBook</option>
                    <option value="DOCX">Microsoft Word</option>
                    <option value="XLSX">Excel Spreadsheet</option>
                    <option value="Link">External Link</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition mt-4 cursor-pointer"
              >
                Authorize Library Registry
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
