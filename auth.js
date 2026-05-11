// ============================================
// SISTEMA DE AUTENTICACIÓN SEGURA
// Panel RPA Avanzado v2.0
// ============================================

const AUTH = {
    // Contraseñas hasheadas con SHA-256 (irreversibles)
    users: {
        'user1': '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4',
        'user2': '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4',
        'user3': '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4',
        'admin': '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918'
    },
    robots: {
        'user1': ['user1'],
        'user2': ['user2'],
        'user3': ['user1', 'user2'],
        'admin': ['admin']
    }
};

// Función para generar hash SHA-256
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}