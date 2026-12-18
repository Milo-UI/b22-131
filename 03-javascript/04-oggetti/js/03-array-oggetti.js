/*
    Negli array possiamo salvare valori di tutti i tipi, quindi possiamo anche creare array di oggetti.

    Quando otteniamo dati da un database, nella maggior parte dei casi riceveremo array di oggetti. Per esempio, se richiediamo a un database una lista di film, questo ci restituirà un array di oggetti film che avranno le loro proprietà (titolo, durata, anno, attori, regista, ecc.)
*/
let user = {
    nome: 'Mario',
    eta: 30,
    email: 'mario@idraulico.it',
    paese: 'Italia',
    posts: [
        {
            title: 'Perché saltare in testa ai goomba?',
            likes: 50
        },
        {
            title: 'Come salvare una principessa in 10 passi',
            likes: 30
        }
    ],

    login: function () {
        console.log("L'utente è loggato");
    },
    logout: function () {
        console.log("L'utente non è loggato");
    },
    stampaPost() {
        console.log('Questo utente ha scritto i seguenti post:');
        this.posts.forEach(post => {
            console.log(`Titolo: "${post.title}" - ${post.likes} like`);
        })
    }
};

user.stampaPost();