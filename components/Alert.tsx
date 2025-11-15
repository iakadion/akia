import React from 'react';
import { Icon } from './Icon';
import { IconType } from '../types';

interface AlertProps {
  severity: 'info' | 'success' | 'error';
  content: string;
}

const alertConfig = {
  info: {
    icon: 'alert-info' as IconType,
    color: 'brand-primary',
    bg: 'brand-primary/10',
    border: 'border-brand-primary/50'
  },
  success: {
    icon: 'alert-success' as IconType,
    color: 'brand-success',
    bg: 'brand-success/10',
    border: 'border-brand-success/50'
  },
  error: {
    icon: 'alert-error' as IconType,
    color: 'brand-error',
    bg: 'brand-error/10',
    border: 'border-brand-error/50'
  }
}

const Alert: React.FC<AlertProps> = ({ severity, content }) => {
    const config = alertConfig[severity];

    return (
        <div className={`my-6 p-4 flex items-start gap-4 rounded-lg border ${config.bg} ${config.border}`}>
            <Icon name={config.icon} className={`h-6 w-6 text-${config.color} flex-shrink-0 mt-0.5`} />
            <p className="text-brand-light">{content}</p>
        </div>
    );
};

export default Alert;