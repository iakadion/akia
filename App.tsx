import React, { useState, useCallback, useMemo, useEffect } from 'react';
import TopBar from './components/TopBar';
import BottomNavBar from './components/BottomNavBar';
import Content from './components/Content';
import Intro from './components/Intro';
import Modal from './components/Modal';
import { documentationData } from './constants/documentationData';
import { DocumentationSection, NavGroup } from './types';
import { Icon } from './components/Icon';
import AnimatedBackground from './components/AnimatedBackground';


const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSectionId, setActiveSectionId] = useState<string>('introduction');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState(documentationData);

  useEffect(() => {
    if (searchTerm === '') {
      setFilteredData(documentationData);
    } else {
      const lowercasedFilter = searchTerm.toLowerCase();
      const filtered = documentationData.map(section => {
        const newContentBlocks = section.contentBlocks.filter(block => {
          if ('content' in block && typeof block.content === 'string') {
            return block.content.toLowerCase().includes(lowercasedFilter);
          }
          if ('title' in block && typeof block.title === 'string') {
            return block.title.toLowerCase().includes(lowercasedFilter);
          }
          return false;
        });
        return { ...section, contentBlocks: newContentBlocks };
      }).filter(section => section.contentBlocks.length > 0 || section.title.toLowerCase().includes(lowercasedFilter));
      setFilteredData(filtered);
    }
  }, [searchTerm]);

  const handleIntroFinish = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleSelectSection = useCallback((id: string) => {
    setActiveSectionId(id);
    setIsModalOpen(false);
    setSearchTerm(''); // Clear search on new section selection
    const contentElement = document.getElementById('main-content');
    if (contentElement) {
      contentElement.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);
  
  const navGroups: NavGroup[] = useMemo(() => [
    { id: 'introduction', title: 'Intro', icon: 'book', sectionIds: ['introduction'] },
    { id: 'architecture', title: 'Core', icon: 'layers', sectionIds: ['core-architecture', 'transpilation-engine'] },
    { id: 'usage', title: 'Usage', icon: 'code', sectionIds: ['quick-start', 'configuration', 'repository-api'] },
    { id: 'more', title: 'More', icon: 'toggle', sectionIds: ['ui-showcase', 'ecosystem', 'branding-validation'] },
  ], []);

  const activeGroup = useMemo(() => 
    navGroups.find(g => g.sectionIds.includes(activeSectionId))?.id || 'introduction',
    [navGroups, activeSectionId]
  );
  
  const activeSection: DocumentationSection | undefined = useMemo(() => {
    const section = filteredData.find(section => section.id === activeSectionId);
    return section && section.contentBlocks.length > 0 ? section : documentationData.find(s => s.id === activeSectionId);
  }, [activeSectionId, filteredData]);

  const moreMenuSections = useMemo(() => 
    documentationData.filter(sec => 
      navGroups.find(g => g.id === 'more')?.sectionIds.includes(sec.id)
    ), [navGroups]);

  if (showIntro) {
    return <Intro onFinish={handleIntroFinish} />;
  }

  return (
    <div className="relative min-h-screen bg-transparent">
      <AnimatedBackground />
      <TopBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <main id="main-content" className="relative z-10 w-full overflow-y-auto" style={{paddingTop: '5rem', paddingBottom: '5rem'}}>
        {activeSection ? <Content section={activeSection} /> : (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] text-center px-6">
            <Icon name="search" className="h-16 w-16 text-brand-muted mb-4" />
            <h2 className="text-3xl font-heading font-bold text-white">No Results Found</h2>
            <p className="text-brand-muted mt-2">Try adjusting your search term.</p>
          </div>
        )}
      </main>
      <BottomNavBar 
        navGroups={navGroups}
        activeGroupId={activeGroup}
        onSelectSection={handleSelectSection}
        onOpenModal={() => setIsModalOpen(true)}
      />
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Explore More Sections"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {moreMenuSections.map(section => (
            <button
              key={section.id}
              onClick={() => handleSelectSection(section.id)}
              className="group flex items-center gap-4 p-4 rounded-lg hover:bg-white/5 text-left transition-colors"
            >
              <Icon name={section.icon} className="h-6 w-6 text-brand-cyan flex-shrink-0 transition-transform group-hover:scale-110" />
              <span className="text-brand-light font-semibold">{section.title}</span>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
};

export default App;