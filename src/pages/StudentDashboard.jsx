import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { blockchainService } from '../services/mockServices';
import { FileText, Share2, Eye, Key, X } from 'lucide-react';
import Input from '../components/ui/Input';

const StudentDashboard = () => {
    const [documents, setDocuments] = useState([]);
    const [collegeName, setCollegeName] = useState('');
    const [selectedDoc, setSelectedDoc] = useState(null);
    const [generatedCodeData, setGeneratedCodeData] = useState(null);
    const [activeTags, setActiveTags] = useState([
        { doc: 'Bachelor of Computer Science', code: '192837465', expires: '23h 45m', views: 3 }
    ]);

    useEffect(() => {
        const loadDocs = async () => {
            const docs = await blockchainService.getDocumentsForStudent();
            setDocuments(docs);
        };
        loadDocs();
    }, []);

    const handleShare = (doc) => {
        const code = `1${Date.now().toString().slice(-6)}X${Math.floor(Math.random() * 100)}`;
        const newTag = { code, docTitle: doc.title, expires: '24 hours' };
        setGeneratedCodeData(newTag);
        setSelectedDoc(doc);

        // Add to active tags immediately for demo
        setActiveTags(prev => [...prev, { doc: doc.title, code, expires: '24 hours', views: 0 }]);
    };

    const closeShareModal = () => {
        setSelectedDoc(null);
        setGeneratedCodeData(null);
    };

    const handleRevoke = (code) => {
        setActiveTags(prev => prev.filter(tag => tag.code !== code));
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold">My Credentials</h1>

                <div className="mt-4 max-w-sm">
                    <Input
                        label="Enrolled at"
                        placeholder="e.g. Stanford University"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        className="bg-white border-slate-200 text-slate-900"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documents.map((doc, idx) => (
                    <Card key={doc.id} className="flex flex-col gap-4 animate-slide-up" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-[rgba(var(--primary-hue),var(--primary-sat),var(--primary-lig),0.1)] rounded-lg text-[var(--color-primary)]">
                                <FileText size={24} />
                            </div>
                            <Badge variant="success">Verified</Badge>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg">{doc.title}</h3>
                            <p className="text-sm text-[var(--color-text-muted)]">{doc.issuer}</p>
                            <p className="text-xs text-[var(--color-text-muted)] mt-1">Issued: {doc.date}</p>
                        </div>

                        <div className="mt-auto flex gap-2 pt-4">
                            <Button variant="outline" size="sm" className="flex-1">
                                <Eye size={16} /> View
                            </Button>
                            <Button variant="primary" size="sm" className="flex-1" onClick={() => handleShare(doc)}>
                                <Share2 size={16} /> Share
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Active Codes Section */}
            {documents.length > 0 && (
                <div className="pt-8 border-t border-[var(--color-border)]">
                    <h2 className="text-xl font-bold mb-4">Active Access Codes</h2>
                    <Card className="overflow-hidden p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[600px]">
                                <thead>
                                    <tr className="bg-[var(--color-surface-hover)] border-b border-[var(--color-border)]">
                                        <th className="p-4 font-medium text-[var(--color-text-muted)]">Document</th>
                                        <th className="p-4 font-medium text-[var(--color-text-muted)]">Code</th>
                                        <th className="p-4 font-medium text-[var(--color-text-muted)]">Expires</th>
                                        <th className="p-4 font-medium text-[var(--color-text-muted)]">Views</th>
                                        <th className="p-4 font-medium text-[var(--color-text-muted)]">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {activeTags.length > 0 ? (
                                        activeTags.map((tag, i) => (
                                            <tr key={i} className="border-b border-[var(--color-border)] hover:bg-[var(--color-surface-hover)] transition-colors">
                                                <td className="p-4 font-medium">{tag.doc}</td>
                                                <td className="p-4 font-mono text-[var(--color-primary)]">{tag.code}</td>
                                                <td className="p-4 text-sm">{tag.expires}</td>
                                                <td className="p-4 text-sm flex items-center gap-2">
                                                    <Eye size={14} className="text-[var(--color-text-muted)]" />
                                                    {tag.views}
                                                </td>
                                                <td className="p-4">
                                                    <Button size="sm" variant="danger" className="h-8 px-3 text-xs" onClick={() => handleRevoke(tag.code)}>Revoke</Button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr className="hover:bg-[var(--color-surface-hover)] transition-colors">
                                            <td className="p-4" colSpan="4">
                                                <div className="flex items-center justify-center text-[var(--color-text-muted)] text-sm py-4">
                                                    No active access codes
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            )}

            {/* Share Modal */}
            {selectedDoc && generatedCodeData && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-[#1e293b] border border-[var(--color-border)] rounded-xl max-w-md w-full p-6 relative shadow-2xl animate-slide-up">
                        <button onClick={closeShareModal} className="absolute top-4 right-4 text-[var(--color-text-muted)] hover:text-white">
                            <X size={20} />
                        </button>

                        <h2 className="text-xl font-bold mb-4">Share Document</h2>
                        <p className="text-sm text-[var(--color-text-muted)] mb-6">
                            Generate a time-limited access code for employers to verify <b>{selectedDoc.title}</b>.
                        </p>

                        <div className="space-y-4">
                            <div className="bg-black/30 p-4 rounded-lg border border-[var(--color-border)] flex items-center justify-between">
                                <div className="font-mono text-lg text-[var(--color-primary)]">{generatedCodeData.code}</div>
                                <Button size="sm" variant="ghost" onClick={() => navigator.clipboard.writeText(generatedCodeData.code)}>Copy</Button>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                                <Key size={16} />
                                <span>Expires in: {generatedCodeData.expires}</span>
                            </div>

                            <div className="p-3 bg-[rgba(var(--success-hue),var(--success-sat),var(--success-lig),0.1)] rounded text-sm text-[var(--color-success)] border border-[rgba(var(--success-hue),var(--success-sat),var(--success-lig),0.2)]">
                                Code added to Active List. Employers can now verify this document using this code.
                            </div>

                            <Button className="w-full" onClick={closeShareModal}>
                                Done
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
