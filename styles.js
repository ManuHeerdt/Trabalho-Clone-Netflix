import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#0D1117',
        paddingHorizontal: 20,
        paddingTop: 40,
    },

    titulo: {
        fontSize: 34,
        fontWeight: 'bold',
        color: '#6EC6FF',
        textAlign: 'center',
        marginBottom: 10,
        letterSpacing: 1,
    },

    subtitulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#6EC6FF',
        marginBottom: 20,
        marginTop: 15,
    },

    input: {
        backgroundColor: '#1A1F29',
        color: '#FFFFFF',
        borderRadius: 15,
        padding: 15,
        fontSize: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#6EC6FF',
    },

    inputResumo: {
        height: 120,
        textAlignVertical: 'top',
    },

    botao: {
        backgroundColor: '#6EC6FF',
        padding: 18,
        borderRadius: 15,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20,

        shadowColor: '#6EC6FF',
        shadowOpacity: 0.35,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 5,
        },

        elevation: 8,
    },

    textoBotao: {
        color: '#0D1117',
        fontWeight: 'bold',
        fontSize: 18,
    },

    card: {
        backgroundColor: '#161B22',
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#6EC6FF',

        shadowColor: '#000',
        shadowOpacity: 0.4,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 5,
        },

        elevation: 10,
    },

    imagem: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },

    nome: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: 'bold',
        paddingHorizontal: 15,
        paddingTop: 15,
    },

    info: {
        color: '#BFC9D4',
        fontSize: 16,
        paddingHorizontal: 15,
        marginTop: 8,
    },

    resumo: {
        color: '#FFFFFF',
        fontSize: 15,
        lineHeight: 24,
        paddingHorizontal: 15,
        paddingBottom: 20,
        marginTop: 8,
    },

    vazio: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 80,
    },

    textoVazio: {
        color: '#888',
        fontSize: 18,
        textAlign: 'center',
    },
    botaoExcluir: {
        backgroundColor: '#E53935',
        margin: 15,
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
    },

    textoExcluir: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    imagemDetalhes: {
        width: '100%',
        height: 450,
        resizeMode: 'cover',
    },

    cardDetalhes: {
        backgroundColor: '#161B22',
        margin: 20,
        borderRadius: 20,
        padding: 20,
    },

    nomeDetalhes: {
        color: '#FFFFFF',
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 15,
    },

    tituloResumo: {
        color: '#6EC6FF',
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10,
    },

    botaoExcluir: {
        backgroundColor: '#E53935',
        marginTop: 30,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },

});

export default styles;
