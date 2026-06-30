import React from 'react';
import {
    ScrollView,
    View,
    Text,
    Image,
    TouchableOpacity,
} from 'react-native';

export default function Detalhes({ route, navigation, excluirFilme, styles }) {

    const { filme } = route.params;

    function excluir() {
        excluirFilme(filme.id);
        navigation.goBack();
    }

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <Image
                source={{ uri: filme.capa }}
                style={styles.imagemDetalhes}
            />

            <View style={styles.cardDetalhes}>

                <Text style={styles.nomeDetalhes}>
                    {filme.nome}
                </Text>

                <Text style={styles.info}>
                    Ano: {filme.ano}
                </Text>

                <Text style={styles.info}>
                    Gênero: {filme.genero}
                </Text>

                <Text style={styles.tituloResumo}>
                    Resumo
                </Text>

                <Text style={styles.resumo}>
                    {filme.resumo}
                </Text>

                <TouchableOpacity
                    style={styles.botaoExcluir}
                    onPress={excluir}
                >
                    <Text style={styles.textoBotao}>
                        Excluir Filme
                    </Text>
                </TouchableOpacity>

            </View>

        </ScrollView>
    );
}