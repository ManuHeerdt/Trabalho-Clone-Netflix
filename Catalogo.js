import React from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
} from 'react-native';

export default function Catalogo({ filmes, styles, excluirFilme }) {
    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Filmes Cadastrados
            </Text>

            <FlatList
                data={filmes}
                keyExtractor={(item) => item.id}

                ListEmptyComponent={
                    <View style={styles.vazio}>
                        <Text style={styles.textoVazio}>
                            Nenhum filme cadastrado.
                        </Text>
                    </View>
                }

                renderItem={({ item }) => (
                    <View style={styles.card}>

                        <Image
                            source={{ uri: item.capa }}
                            style={styles.imagem}
                        />

                        <Text style={styles.nome}>
                            {item.nome}
                        </Text>

                        <Text style={styles.info}>
                            Ano: {item.ano}
                        </Text>

                        <Text style={styles.info}>
                            Gênero: {item.genero}
                        </Text>

                        <Text style={styles.info}>
                            Resumo:
                        </Text>

                        <Text style={styles.resumo}>
                            {item.resumo}
                        </Text>

                        <TouchableOpacity
                            style={styles.botaoExcluir}
                            onPress={() => excluirFilme(item.id)}
                        >
                            <Text style={styles.textoExcluir}>
                                Excluir Filme
                            </Text>
                        </TouchableOpacity>

                    </View>
                )}
            />

        </View>
    );

}