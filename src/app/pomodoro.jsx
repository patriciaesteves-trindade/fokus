import { useRef, useState } from "react";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { FokusButton } from "../components/FokusButton";
import { ActionButton } from "../components/ActionButton";
import { Timer } from "../components/Timer";
import { IconPause, IconPlay } from "../components/Icons";
import { Footer } from "../components/Footer";

const pomodoro =[
        {
            id: 'foco',
            initialValue: 25*60,
            image: require('@/assets/foco.png'),
            display: 'Foco'
        },
        {
            id: 'curto',
            initialValue: 5*60,
            image: require('@/assets/curto.png'),
            display: 'Pausa Curta'
        },
        {
            id: 'longo',
            initialValue: 15*60,
            image: require('@/assets/longo.png'),
            display: 'Pausa Longa'
        }
    ]

export default function Pomodoro(){
    
    const [typeTimer, setTypeTimer] = useState(pomodoro[0]);
    const [seconds, setSeconds] = useState(pomodoro[0].initialValue)
    const [timerRunning, setTimerRunning] = useState(false);

    const timerRef = useRef(null);

    const clear = () => {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setTimerRunning(false);
    }

    //função responsável por alterar o estado do timer a partir da troca do tipo de contexto
    const toogleTypeTimer = (newTypeTimer) => {
        setTypeTimer(newTypeTimer)
        setSeconds(newTypeTimer.initialValue);
        clear();
       
    }

    //função responsável por alterar o estado do timer
    const toogleTimer = () => {
        if (timerRef.current){
            //pause
            clear();
            return
        }
        setTimerRunning(true)
        const id = setInterval(() => {
            setSeconds(oldState  => { 
                if (oldState === 0){
                    clear();
                    return typeTimer.initialValue
                }
               return oldState - 1
            })
        }, 1000)
        timerRef.current = id

    }

    return(
        <View style={styles.container}>
            <Image source={typeTimer.image} />
            <View style={styles.actions}>
                <View style={styles.context}>
                    {pomodoro.map(p => (
                        <ActionButton 
                            key={p.id}
                            active={typeTimer.id === p.id}
                            onPress={() => toogleTypeTimer(p)}
                            display={p.display}
                        />
                    ))}
                </View>
                <Timer 
                    totalSeconds={seconds} 
                />
                <FokusButton 
                    title= {timerRunning ? "Pausar" : "Começar"}
                    icon={timerRunning ? <IconPause /> : <IconPlay />}
                    onPress={toogleTimer}
                />
            </View>
            <Footer />
            
        </View>

    )
}

const styles =StyleSheet.create({
    container:{
        flex:1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#021123',
        gap: 40
    },
    actions:{
        padding: 24,
        backgroundColor: '#14448080',
        width: '80%',
        borderRadius: 32,
        borderWidth: 2,
        borderColor: '#144480',
        gap: 32
    },
    context:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around'
    },
    timer:{
        color: '#fff',
        fontSize: 54,
        fontWeight: 'bold',
        textAlign: 'center'
    },
})