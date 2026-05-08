import React from "react";
import { View, Text } from "react-native";

import { estilos } from "../styleSheet/style";

function Cabecalho() {
    return (
        <View style={estilos.cabecalho}>
            <Text style={estilos.tituloCabecalho}>
                Componente Picker
            </Text>
        </View>
    );
}

export default Cabecalho;