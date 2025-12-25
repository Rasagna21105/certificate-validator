import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { ipfsService, blockchainService, mockDelay } from '../services/mockServices';
import { Upload, FileText, CheckCircle, Lock, Database } from 'lucide-react';

const IssuerDashboard = () => {
    const [file, setFile] = useState(null);
    const [studentAddress, setStudentAddress] = useState('');
    const [docType, setDocType] = useState('');
    const [collegeName, setCollegeName] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleIssue = async () => {
        if (!file || !studentAddress || !collegeName) return;

        try {
            setIsProcessing(true);
            const ipfsHash = await ipfsService.uploadElement(file);
            const signature = await blockchainService.signHash(ipfsHash, 'issuer_1');
            const tx = await blockchainService.storeRecord({
                student: studentAddress,
                ipfsHash,
                signature,
                type: docType,
                issuer: collegeName // Passed as issuer
            });

            console.log(tx);
            setResult({
                ipfsHash,
                signature,
                txHash: tx.txHash
            });
            setFile(null);
            setStudentAddress('');
            setDocType('');
            setCollegeName('');
        } catch (error) {
            console.error(error);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-gray-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Issuer Portal</h1>
                </div>
            </div>

            <Card className="border-t-4 border-t-primary-500 bg-white">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary-50 rounded-lg">
                        <FileText className="text-primary-600" size={24} />
                    </div>
                    <h2 className="text-xl font-semibold text-slate-900">New Credential</h2>
                </div>

                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Student Roll No"
                            placeholder="e.g. 2021CS01"
                            value={studentAddress}
                            onChange={(e) => setStudentAddress(e.target.value)}
                        />
                        <Input
                            label="College Name"
                            placeholder="e.g. Stanford University"
                            value={collegeName}
                            onChange={(e) => setCollegeName(e.target.value)}
                        />
                        <Input
                            label="Degree Type"
                            placeholder="e.g. Master of Science in CS"
                            value={docType}
                            onChange={(e) => setDocType(e.target.value)}
                            className="md:col-span-2"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-600 ml-1">Document File</label>
                        <div className="relative group cursor-pointer">
                            <input
                                type="file"
                                accept=".pdf"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                onChange={handleFileChange}
                            />
                            <div className={`
                                border-2 border-dashed rounded-xl p-8 transition-all duration-300 text-center
                                ${file
                                    ? 'border-emerald-500/50 bg-emerald-50'
                                    : 'border-slate-200 hover:border-primary-500/50 hover:bg-slate-50'}
                            `}>
                                <div className="flex flex-col items-center gap-3">
                                    {file ? (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                                <FileText size={24} />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{file.name}</p>
                                                <p className="text-xs text-slate-500 mt-1">{(file.size / 1024).toFixed(2)} KB</p>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-primary-50 flex items-center justify-center text-slate-400 group-hover:text-primary-600 transition-colors">
                                                <Upload size={24} />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Click to Upload PDF</p>
                                                <p className="text-xs text-slate-400 mt-1">Analyzed locally before IPFS upload</p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <Button
                        className="w-full mt-2"
                        size="lg"
                        onClick={handleIssue}
                        disabled={isProcessing || !file || !studentAddress}
                        loading={isProcessing}
                    >
                        {isProcessing ? 'Uploading Certificate...' : 'Upload Certificate'}
                    </Button>

                    {result && (
                        <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 animate-slide-up">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2 text-emerald-700">
                                    <CheckCircle size={20} />
                                    <span className="font-bold">Minted Successfully</span>
                                </div>
                                <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold tracking-wider">CONFIRMED</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="p-3 bg-white rounded-lg border border-emerald-100 shadow-sm">
                                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">IPFS Hash</span>
                                    <span className="text-xs font-mono text-slate-700 truncate block">{result.ipfsHash}</span>
                                </div>
                                <div className="p-3 bg-white rounded-lg border border-emerald-100 shadow-sm">
                                    <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Tx Hash</span>
                                    <span className="text-xs font-mono text-blue-600 cursor-pointer hover:underline truncate block">{result.txHash}</span>
                                </div>
                            </div>

                            <Button
                                variant="ghost"
                                size="sm"
                                className="w-full mt-3 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100"
                                onClick={() => setResult(null)}
                            >
                                Issue Another
                            </Button>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default IssuerDashboard;
