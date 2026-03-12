import React from 'react';
import { View, Text, Image, StatusBar } from 'react-native';

function App() {

  return (
    <View style={{
      flex: 1,
      backgroundColor: "#ffffff"
    }}>

      <StatusBar backgroundColor="#3b3b98" barStyle="light-content"/>

      {/* Barra superior */}
      <View style={{
        backgroundColor: "#3b3b98",
        paddingVertical: 20,
        alignItems: "center"
      }}>
        <Text style={{
          color: "white",
          fontSize: 20,
          fontWeight: "bold"
        }}>
          Immediato
        </Text>

        <Text style={{
          color: "white",
          fontSize: 12
        }}>
          PARA MOTOBOY
        </Text>
      </View>

      {/* SEGUNDA BARRA (roxo claro) */}
      <View style={{
        height: 40,
        backgroundColor: "#7c7bc4"
      }}/>


      <View style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 30
      }}>

        {/* Círculo com imagem PNG */}
        <View style={{
          width: 160,
          height: 160,
          borderRadius: 80,
          backgroundColor: "#3b3b98",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 30
        }}>

          <Image
            source={require('./img/img1.png')}
            style={{
              width: 90,
              height: 90,
              resizeMode: "contain"
            }}
          />

        </View>

        <Text style={{
          textAlign: "center",
          fontSize: 18,
          color: "#333",
          lineHeight: 28
        }}>
          Seja independente,{"\n"}
          trabalhe menos e{"\n"}
          ganhe bem mais. Dê{"\n"}
          um adeus ao seu{"\n"}
          chefe!
        </Text>

      </View>

      
      <View style={{
        height: 50,
        backgroundColor: "#C000FF"
      }}/>

    </View>
  );
}

export default App;