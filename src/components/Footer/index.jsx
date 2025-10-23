import { StyleSheet, Text, View } from "react-native";

export const Footer = () =>{
    return (
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Projeto Ficticio Desenvlvido para fins de apredizagem.
        </Text>
        <Text style={styles.footerText}>
          Desenvolvido pelos alunos do Curso de DEV - Sesi/Senai Pederneiras.
        </Text>
      </View>
    );
}

const styles =StyleSheet.create({
    footer:{
        width: '80%'
    },
    footerText:{
        color: '#98a0a8',
        textAlign: 'center',
        fontSize: 12.5
    }
})