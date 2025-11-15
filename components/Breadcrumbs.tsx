import React from 'react';
import { Icon } from './Icon';

interface BreadcrumbsProps {
    sectionTitle: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ sectionTitle }) => {
    return (
        <nav className="mb-4 flex items-center text-sm text-brand-muted">
            <span>AKIA.js Docs</span>
            <Icon name="chevron-right" className="h-4 w-4 mx-2" />
            <span className="text-brand-light font-semibold">{sectionTitle}</span>
        </nav>
    );
};

export default Breadcrumbs;