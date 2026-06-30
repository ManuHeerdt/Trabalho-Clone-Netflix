import React, { useState } from 'react';
import { Alert, TouchableOpacity, Text } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './screens/Home';
import Cadastro from './screens/Cadastro';
import Detalhes from './screens/Detalhes';

import styles from './styles';

const Stack = createNativeStackNavigator();

export default function App() {

  const [filmes, setFilmes] = useState([]);

  function adicionarFilme(filme) {

    if (
      !filme.nome ||
      !filme.ano ||
      !filme.genero ||
      !filme.capa ||
      !filme.resumo
    ) {

      Alert.alert(
        "Erro",
        "Preencha todos os campos."
      );

      return false;
    }

    filme.id = Date.now().toString();

    setFilmes([...filmes, filme]);

    return true;

  }

  function excluirFilme(id){

      Alert.alert(

        "Excluir",

        "Deseja realmente excluir este filme?",

        [

          {
            text:"Cancelar",
            style:"cancel"
          },

          {

            text:"Excluir",

            style:"destructive",

            onPress:()=>{

              setFilmes(

                filmes.filter(

                  filme=>filme.id !== id

                )

              );

            }

          }

        ]

      );

  }

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen

          name="Home"

          options={({navigation})=>({

            title:"MANUFLIX",

            headerStyle:{

              backgroundColor:"#0D1117"

            },

            headerTintColor:"#6EC6FF",

            headerTitleStyle:{

              fontWeight:"bold",

              fontSize:28

            },

            headerRight:()=> (

              <TouchableOpacity

                onPress={()=>navigation.navigate("Cadastro")}

              >

                <Text
                  style={{
                    color:"#6EC6FF",
                    fontSize:34,
                    fontWeight:"bold"
                  }}
                >
                  ＋
                </Text>

              </TouchableOpacity>

            )

          })}

        >

          {(props)=>

            <Home

              {...props}

              filmes={filmes}

              styles={styles}

            />

          }

        </Stack.Screen>

        <Stack.Screen

          name="Cadastro"

          options={{

            title:"Cadastrar Filme",

            headerStyle:{

              backgroundColor:"#0D1117"

            },

            headerTintColor:"#6EC6FF"

          }}

        >

          {(props)=>

            <Cadastro

              {...props}

              adicionarFilme={adicionarFilme}

              styles={styles}

            />

          }

        </Stack.Screen>

        <Stack.Screen

          name="Detalhes"

          options={{

            title:"Detalhes",

            headerStyle:{

              backgroundColor:"#0D1117"

            },

            headerTintColor:"#6EC6FF"

          }}

        >

          {(props)=>

            <Detalhes

              {...props}

              excluirFilme={excluirFilme}

              styles={styles}

            />

          }

        </Stack.Screen>

      </Stack.Navigator>

    </NavigationContainer>

  );

}