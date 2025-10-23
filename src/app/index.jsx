import { Image, StyleSheet, Text, View } from "react-native";
import { FokusButton } from "../components/FokusButton";
import { Footer } from "../components/Footer";
import { router } from "expo-router";

export default function Index(){
    return (
        <View style={styles.container}>
            <Image source={require('@/assets/logo_inicial.png')}/>
            <View>
                <Text style={styles.title}>
                    Otimize sua {'\n'}produtividade,{'\n'}
                    <Text style={styles.bold}>
                        mergulhe no que {'\n'}importa
                    </Text>
                </Text>
            </View>
            <Image source={require('@/assets/imagem_tela_inicial.png')}/>
            <FokusButton title={'Quero iniciar!'} onPress={() =>router.navigate('/pomodoro')}/>
            <Footer />

        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#021123',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 40
    },
    title:{
        color: '#fff',
        fontSize: 26,
        textAlign: 'center'
    },
    bold:{
        fontWeight: 'bold'
    }
})