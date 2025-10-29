import React, { useState, useRef, createElement, Component } from 'react';
import { Typography } from './Typography';
import { LegacyDatabaseFilter } from './showcase/LegacyDatabaseFilter';
import { LegacyEmailTemplate } from './showcase/LegacyEmailTemplate';
import { LegacyBulkSend } from './showcase/LegacyBulkSend';
import { LegacyABTest } from './showcase/LegacyABTest';
import { CausoCampaignGenerator } from './showcase/CausoCampaignGenerator';
import { CausoMultiSource } from './showcase/CausoMultiSource';
import { CausoProspectResearch } from './showcase/CausoProspectResearch';
import { CausoAISuggestions } from './showcase/CausoAISuggestions';
import { DownloadIcon, LoaderIcon } from 'lucide-react';
import html2canvas from 'html2canvas';
export const ComponentsShowcasePage = () => {
  const [exporting, setExporting] = useState(null);
  // References to each component for export
  const componentRefs = {
    legacyDatabaseFilter: useRef(null),
    legacyEmailTemplate: useRef(null),
    legacyBulkSend: useRef(null),
    legacyABTest: useRef(null),
    causoCampaignGenerator: useRef(null),
    causoMultiSource: useRef(null),
    causoProspectResearch: useRef(null),
    causoAISuggestions: useRef(null)
  };
  // New export function with loading state and improved reliability
  const exportComponent = async (refKey, componentName, format) => {
    try {
      setExporting(`${refKey}-${format}`);
      const element = componentRefs[refKey].current;
      if (!element) {
        console.error('Component reference not found');
        return;
      }
      // Wait for any pending renders
      await new Promise(resolve => setTimeout(resolve, 100));
      // Use html2canvas with improved settings
      const canvas = await html2canvas(element, {
        backgroundColor: 'white',
        scale: 3,
        useCORS: true,
        allowTaint: true,
        logging: true,
        onclone: (document, element) => {
          // Make sure the element is visible in the cloned document
          element.style.visibility = 'visible';
          element.style.display = 'block';
          element.style.position = 'relative';
        }
      });
      if (format === 'png') {
        // PNG export
        const dataUrl = canvas.toDataURL('image/png');
        downloadFile(dataUrl, `${componentName}.png`);
      } else if (format === 'svg') {
        // SVG export
        const svgData = convertCanvasToSVG(canvas);
        const svgBlob = new Blob([svgData], {
          type: 'image/svg+xml;charset=utf-8'
        });
        const svgUrl = URL.createObjectURL(svgBlob);
        downloadFile(svgUrl, `${componentName}.svg`);
        URL.revokeObjectURL(svgUrl);
      }
    } catch (error) {
      console.error('Error exporting component:', error);
      alert('Export failed. Please try again.');
    } finally {
      setExporting(null);
    }
  };
  // Helper function to download file
  const downloadFile = (url, filename) => {
    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  // Helper function to convert Canvas to SVG
  const convertCanvasToSVG = canvas => {
    const width = canvas.width;
    const height = canvas.height;
    // Create SVG
    const svgElement = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgElement.setAttribute('width', width.toString());
    svgElement.setAttribute('height', height.toString());
    svgElement.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svgElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    // Add image to SVG
    const imageElement = document.createElementNS('http://www.w3.org/2000/svg', 'image');
    imageElement.setAttribute('width', width.toString());
    imageElement.setAttribute('height', height.toString());
    imageElement.setAttribute('x', '0');
    imageElement.setAttribute('y', '0');
    imageElement.setAttribute('href', canvas.toDataURL('image/png'));
    svgElement.appendChild(imageElement);
    return new XMLSerializer().serializeToString(svgElement);
  };
  return <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Typography variant="h2" className="text-primary mb-4">
            Causo vs. Legacy Sales Outreach
          </Typography>
          <Typography className="text-lg text-gray-700 max-w-3xl mx-auto">
            See how Causo's modern, AI-powered approach compares to traditional
            outreach tools
          </Typography>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column - Legacy Components */}
          <div className="space-y-8">
            <Typography variant="h3" className="text-gray-700 mb-4 text-center">
              Legacy Approach
            </Typography>
            <div className="relative group">
              <LegacyDatabaseFilter ref={componentRefs.legacyDatabaseFilter} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'legacyDatabaseFilter-png' || exporting === 'legacyDatabaseFilter-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('legacyDatabaseFilter', 'legacy-database-filter', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('legacyDatabaseFilter', 'legacy-database-filter', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
            <div className="relative group">
              <LegacyEmailTemplate ref={componentRefs.legacyEmailTemplate} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'legacyEmailTemplate-png' || exporting === 'legacyEmailTemplate-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('legacyEmailTemplate', 'legacy-email-template', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('legacyEmailTemplate', 'legacy-email-template', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
            <div className="relative group">
              <LegacyBulkSend ref={componentRefs.legacyBulkSend} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'legacyBulkSend-png' || exporting === 'legacyBulkSend-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('legacyBulkSend', 'legacy-bulk-send', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('legacyBulkSend', 'legacy-bulk-send', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
            <div className="relative group">
              <LegacyABTest ref={componentRefs.legacyABTest} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'legacyABTest-png' || exporting === 'legacyABTest-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('legacyABTest', 'legacy-ab-test', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('legacyABTest', 'legacy-ab-test', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
          </div>
          {/* Right Column - Causo Components */}
          <div className="space-y-8">
            <Typography variant="h3" className="text-primary mb-4 text-center">
              Causo Approach
            </Typography>
            <div className="relative group">
              <CausoCampaignGenerator ref={componentRefs.causoCampaignGenerator} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'causoCampaignGenerator-png' || exporting === 'causoCampaignGenerator-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('causoCampaignGenerator', 'causo-campaign-generator', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('causoCampaignGenerator', 'causo-campaign-generator', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
            <div className="relative group">
              <CausoMultiSource ref={componentRefs.causoMultiSource} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'causoMultiSource-png' || exporting === 'causoMultiSource-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('causoMultiSource', 'causo-multi-source', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('causoMultiSource', 'causo-multi-source', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
            <div className="relative group">
              <CausoProspectResearch ref={componentRefs.causoProspectResearch} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'causoProspectResearch-png' || exporting === 'causoProspectResearch-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('causoProspectResearch', 'causo-prospect-research', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('causoProspectResearch', 'causo-prospect-research', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
            <div className="relative group">
              <CausoAISuggestions ref={componentRefs.causoAISuggestions} />
              <div className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {exporting === 'causoAISuggestions-png' || exporting === 'causoAISuggestions-svg' ? <div className="p-1 rounded-full bg-gray-100">
                    <LoaderIcon className="h-4 w-4 text-gray-700 animate-spin" />
                  </div> : <>
                    <button onClick={() => exportComponent('causoAISuggestions', 'causo-ai-suggestions', 'png')} className="p-1 rounded-full hover:bg-gray-100" title="Download as PNG">
                      <DownloadIcon className="h-4 w-4 text-gray-700" />
                    </button>
                    <button onClick={() => exportComponent('causoAISuggestions', 'causo-ai-suggestions', 'svg')} className="p-1 rounded-full hover:bg-gray-100" title="Download as SVG">
                      <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 14.5L12 9.5L17 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};