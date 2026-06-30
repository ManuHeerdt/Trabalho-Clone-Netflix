import React from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
} from 'react-native';

export default function Home({ navigation, filmes, styles }) {

    return (

        <View style={styles.container}>

            <Text style={styles.subtitulo}>
                Filmes Disponíveis
            </Text>

            <FlatList
                data={filmes}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}

                ListEmptyComponent={
                    <View style={styles.vazio}>
                        <Text style={styles.textoVazio}>
                            Nenhum filme cadastrado.
                        </Text>

                        <Text
                            style={{
                                color: "#888",
                                marginTop: 10,
                                textAlign: "center",
                            }}
                        >
                            Clique no botão ＋ para adicionar seu primeiro filme.
                        </Text>
                    </View>
                }

                renderItem={({ item }) => (

                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() =>
                            navigation.navigate("Detalhes", {
                                filme: item,
                            })
                        }
                    >

                        <View style={styles.card}>

                            <Image
                                source={{ uri: item.capa }}
                                style={styles.imagem}
                            />

                            <View
                                style={{
                                    padding: 15,
                                }}
                            >

                                <Text style={styles.nome}>
                                    {item.nome}
                                </Text>

                                <Text style={styles.info}>
                                    {item.ano}
                                </Text>

                                <Text style={styles.info}>
                                    {item.genero}
                                </Text>

                                <Text
                                    numberOfLines={2}
                                    style={styles.resumo}
                                >
                                    {item.resumo}
                                </Text>

                            </View>

                        </View>

                    </TouchableOpacity>

                )}

            />

        </View>

    );

}