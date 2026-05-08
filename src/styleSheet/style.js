import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#87CEEB',
        alignItems: 'center',
    },

    cabecalho: {
        width: '100%',
        height: 150,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
    },

    tituloCabecalho: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#87CEEB',
    },

    conteudo: {
        width: '100%',
        alignItems: 'center',
        marginTop: 30,
    },

    tituloConteudo: {
        fontSize: 24,
        marginBottom: 25,
    },

    inputNome: {
        width: '85%',
        height: 50,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        paddingLeft: 10,
        marginBottom: 20,
    },

    textoConteudo: {
        fontSize: 18,
        marginBottom: 10,
    },

    picker: {
        width: '85%',
        height: 50,
        backgroundColor: 'white',
        marginBottom: 25,
    },

    botao: {
        width: '85%',
        height: 55,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
        marginBottom: 20,
    },

    textoBotao: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },

    textoResultado: {
        fontSize: 18,
        textAlign: 'center',
        paddingHorizontal: 20,
    },

});