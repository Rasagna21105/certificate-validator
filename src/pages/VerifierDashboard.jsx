import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import { blockchainService } from '../services/mockServices';
import { Search, ShieldCheck, AlertTriangle, Check, FileCheck } from 'lucide-react';

const VerifierDashboard = () => {
    const [code, setCode] = useState('');
    const [collegeName, setCollegeName] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

    const handleVerify = async () => {
        if (!code || !collegeName) return;
        setLoading(true);
        setResult(null);
        setHasSearched(false);

        try {
            const res = await blockchainService.verifyAccessCode(code);
            setResult(res);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setHasSearched(true);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold">Document Verification</h1>

            </div>

            <Card className="p-8">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="w-full space-y-4">
                        <Input
                            label="Issuing College Name"
                            placeholder="e.g. Stanford University"
                            value={collegeName}
                            onChange={(e) => setCollegeName(e.target.value)}
                        />
                        <Input
                            label="Access Code"
                            placeholder="Enter the code provided by the candidate"
                            className="w-full text-lg py-3"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                        />
                    </div>
                    <Button
                        className="h-[50px] px-8"
                        onClick={handleVerify}
                        loading={loading}
                        disabled={!code || loading}
                    >
                        {loading ? 'Verifying...' : 'Verify Document'}
                    </Button>
                </div>
            </Card>

            {hasSearched && result && (
                <div className="space-y-6 animate-slide-up">
                    {result.isValid ? (
                        <div className="relative overflow-hidden rounded-xl border border-[var(--color-success)] bg-[rgba(var(--success-hue),var(--success-sat),var(--success-lig),0.05)] p-8">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <ShieldCheck size={120} className="text-[var(--color-success)]" />
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-full bg-[var(--color-success)] flex items-center justify-center text-white shadow-[0_0_20px_rgba(var(--success-hue),var(--success-sat),50%,0.5)]">
                                    <Check size={32} strokeWidth={3} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-[var(--color-success)]">Verification Successful</h2>
                                    <p className="text-[var(--color-text-muted)]">The document is authentic and untampered.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                                <div className="space-y-4">
                                    <div>
                                        <span className="text-sm text-[var(--color-text-muted)] block mb-1">Document Title</span>
                                        <span className="text-xl font-semibold">{result.document.title}</span>
                                    </div>
                                    <div>
                                        <span className="text-sm text-[var(--color-text-muted)] block mb-1">Issued To</span>
                                        <span className="text-lg">{result.document.student}</span>
                                    </div>
                                    <div>
                                        <span className="text-sm text-[var(--color-text-muted)] block mb-1">Issuing Authority</span>
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-[var(--color-primary)]">{result.document.issuer}</span>
                                            <Badge variant="info">Trusted Issuer</Badge>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 bg-black/20 p-4 rounded-lg border border-[var(--color-border)]">
                                    <h3 className="font-semibold flex items-center gap-2">
                                        <FileCheck size={18} /> Blockchain Proof
                                    </h3>
                                    <div className="space-y-2 text-xs font-mono text-[var(--color-text-muted)] break-all">
                                        <div>
                                            <span className="block opacity-50">IPFS Hash</span>
                                            <span>{result.document.ipfsHash}</span>
                                        </div>
                                        <div>
                                            <span className="block opacity-50">Issuer Signature</span>
                                            <span>{result.document.signature}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[var(--color-success)] mt-2">
                                            <ShieldCheck size={14} /> Cryptographic Signature Matched
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    ) : (
                        <div className="rounded-xl border border-[var(--color-danger)] bg-[rgba(var(--danger-hue),var(--danger-sat),var(--danger-lig),0.05)] p-8 flex items-center gap-6">
                            <div className="w-16 h-16 rounded-full bg-[var(--color-danger)] flex items-center justify-center text-white">
                                <AlertTriangle size={32} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-[var(--color-danger)]">Verification Failed</h2>
                                <p className="text-[var(--color-text-muted)]">The access code is invalid, expired, or the document has been tampered with.</p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default VerifierDashboard;
