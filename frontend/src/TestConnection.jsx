// frontend/src/TestConnection.jsx
import React, { useState } from 'react';

export const TestConnection = () => {
    const [message, setMessage] = useState('');
    const [data, setData] = useState(null);

    // Utiliser 127.0.0.1 au lieu de localhost
    const API_URL = 'http://127.0.0.1:8000/api/v1';

    const testerAPI = async () => {
        setMessage('Test en cours...');
        setData(null);

        try {
            console.log('Tentative de connexion à :', API_URL);

            const response = await fetch(API_URL + '/', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
                mode: 'cors',
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const result = await response.json();
            setMessage('✅ CONNEXION RÉUSSIE !');
            setData(result);
        } catch (err) {
            console.error('Erreur complète:', err);
            setMessage('❌ ERREUR : ' + err.message +
                '\n\nVérifiez que Django est lancé avec :\n' +
                'cd C:\\Users\\user\\Desktop\\Mon_projet_Django\n' +
                'venv\\Scripts\\activate\n' +
                'python manage.py runserver');
        }
    };

    const testerCategories = async () => {
        setMessage('Test en cours...');
        setData(null);

        try {
            const response = await fetch(API_URL + '/categories/', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
                mode: 'cors',
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const result = await response.json();
            setMessage('✅ CATÉGORIES RÉCUPÉRÉES !');
            setData(result);
        } catch (err) {
            console.error('Erreur:', err);
            setMessage('❌ ERREUR : ' + err.message);
        }
    };

    return (
        <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'Arial' }}>
            <h1 style={{ color: '#0f6cbf' }}>🧪 Test Connexion</h1>

            <div style={{
                backgroundColor: '#fff3cd',
                padding: '15px',
                margin: '20px auto',
                maxWidth: '600px',
                borderRadius: '8px',
                textAlign: 'left'
            }}>
                <strong>📋 Vérifications :</strong><br />
                1. Django lancé ? → <a href="http://127.0.0.1:8000/api/v1/" target="_blank" rel="noopener noreferrer">http://127.0.0.1:8000/api/v1/</a><br />
                2. CORS configuré ? → CORS_ALLOW_ALL_ORIGINS = True<br />
                3. Port 8000 libre ? → Pas d'autre programme dessus
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', margin: '30px' }}>
                <button onClick={testerAPI} style={{
                    padding: '15px 30px', fontSize: '16px',
                    backgroundColor: '#0f6cbf', color: 'white',
                    border: 'none', borderRadius: '8px', cursor: 'pointer'
                }}>
                    🔌 Tester API
                </button>

                <button onClick={testerCategories} style={{
                    padding: '15px 30px', fontSize: '16px',
                    backgroundColor: '#357a32', color: 'white',
                    border: 'none', borderRadius: '8px', cursor: 'pointer'
                }}>
                    📂 Tester Catégories
                </button>
            </div>

            {message && (
                <div style={{
                    margin: '20px auto', padding: '20px', maxWidth: '600px',
                    backgroundColor: message.includes('✅') ? '#d4edda' : '#f8d7da',
                    borderRadius: '8px', fontSize: '14px', whiteSpace: 'pre-line'
                }}>
                    {message}
                </div>
            )}

            {data && (
                <pre style={{
                    textAlign: 'left', backgroundColor: '#f8f9fa',
                    padding: '20px', borderRadius: '8px',
                    maxWidth: '600px', margin: '20px auto',
                    overflow: 'auto', maxHeight: '400px', fontSize: '12px'
                }}>
                    {JSON.stringify(data, null, 2)}
                </pre>
            )}
        </div>
    );
};