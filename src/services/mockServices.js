export const mockDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const ipfsService = {
    uploadElement: async (file) => {
        await mockDelay(1500);
        return `Qm${Math.random().toString(36).substring(2, 15)}...${Math.random().toString(36).substring(2, 5)}`;
    }
};

export const blockchainService = {
    signHash: async (hash, issuerId) => {
        await mockDelay(1000);
        return `0x${Math.random().toString(16).substring(2)}${Math.random().toString(16).substring(2)}`;
    },

    storeRecord: async (record) => {
        await mockDelay(2000);
        return {
            txHash: `0x${Math.random().toString(16).substring(2)}...`,
            blockNumber: Math.floor(Math.random() * 1000000),
            timestamp: new Date().toISOString()
        };
    },

    getDocumentsForStudent: async () => {
        // Mock data
        return [
            {
                id: 1,
                title: 'Bachelor of Computer Science',
                issuer: 'University of Blockchain',
                date: '2023-05-15',
                ipfsHash: 'QmX7y...9zK',
                signature: '0xabc...123',
                verified: true
            },
            {
                id: 2,
                title: 'Advanced Cryptography Certificate',
                issuer: 'Crypto Academy',
                date: '2023-08-20',
                ipfsHash: 'QmY8z...4wL',
                signature: '0xdef...456',
                verified: true
            }
        ];
    },

    verifyAccessCode: async (code) => {
        await mockDelay(1500);
        // Mock valid codes start with '1'
        if (code.startsWith('1')) {
            return {
                isValid: true,
                document: {
                    title: 'Bachelor of Computer Science',
                    student: 'Alex Student',
                    issuer: 'University of Blockchain',
                    date: '2023-05-15',
                    ipfsHash: 'QmX7y...9zK',
                    signature: '0xabc...123',
                    image: 'https://placehold.co/600x400/png?text=Degree+Certificate'
                }
            };
        }
        return { isValid: false };
    }
};
