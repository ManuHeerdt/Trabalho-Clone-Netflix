import React, { useState } from 'react';
import {View,Text,TextInput,TouchableOpacity,ScrollView,Alert} from 'react-native';

export default function Cadastro({ navigation, adicionarFilme, styles }) {

    const [nome, setNome] = useState('');
    const [ano, setAno] = useState('');
    const [genero, setGenero] = useState('');
    const [capa, setCapa] = useState('');
    const [resumo, setResumo] = useState('');

    function salvar() {

        const sucesso = adicionarFilme({nome,ano,genero,capa,resumo});

        if (sucesso) {

            Alert.alert(
                "Sucesso",
                "Filme cadastrado com sucesso!"
            );

            setNome('');
            setAno('');
            setGenero('');
            setCapa('');
            setResumo('');

            navigation.goBack();

        }

    }

    return (

        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <Text style={styles.subtitulo}>
                Preencha os dados abaixo
            </Text>

            <TextInput
                style={styles.input}
                placeholder=" Nome do filme"
                placeholderTextColor="#888"
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                style={styles.input}
                placeholder=" Ano"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={ano}
                onChangeText={setAno}
            />

            <TextInput
                style={styles.input}
                placeholder="Gênero"
                placeholderTextColor="#888"
                value={genero}
                onChangeText={setGenero}
            />

            <TextInput
                style={styles.input}
                placeholder="URL da capa"
                placeholderTextColor="#888"
                value={capa}
                onChangeText={setCapa}
            />

            <TextInput
                style={[styles.input, styles.inputResumo]}
                placeholder=" Resumo do filme"
                placeholderTextColor="#888"
                multiline
                numberOfLines={6}
                value={resumo}
                onChangeText={setResumo}
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={salvar}
            >

                <Text style={styles.textoBotao}>
                    Salvar Filme
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={{
                    marginTop: 15,
                    marginBottom: 40,
                    alignItems: 'center'
                }}
                onPress={() => navigation.goBack()}
            >

                <Text
                    style={{
                        color: '#6EC6FF',
                        fontSize: 16,
                        fontWeight: 'bold'
                    }}
                >
                    Cancelar
                </Text>

            </TouchableOpacity>

        </ScrollView>

    );

}