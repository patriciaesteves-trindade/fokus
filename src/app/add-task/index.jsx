import { Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { IconSave } from "../../components/Icons";
import { TouchableWithoutFeedback } from "react-native-web";


export default function AddTask(){
    return(
        <KeyboardAvoidingView 
            style={styles.container}
             behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={styles.inner}>
                    <Text style={styles.text}>
                        Adicionar tarefa:
                    </Text>
                    <Text style={styles.label}>
                        Em que você está trabalhando?
                    </Text>
                    <TextInput
                        style={styles.input}
                        numberOfLines={5}
                        multiline={true}
                    />
                    <View style={styles.action}>
                        <Pressable style={styles.button}>
                            <IconSave />
                            <Text>
                                Salvar
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#021123',
        alignItems: 'center',
        gap: 24,
        justifyContent: 'center'
    },
    text:{
        color: '#fff',
        fontSize: 26,
        textAlign: 'center'
    },
    inner:{
        backgroundColor: '#98a0a8',
        borderRadius: 8,
        width: '90%',
        padding: 16,
        gap: 32
    },
    label:{
        fontSize: 18,
        fontWeight: 600,
        textAlign: 'center'
    },
    input:{
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        height: 150
    },
    action:{
        flexDirection: 'row',
        justifyContent: 'flex-end'
    },
    button:{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4
    }
})

