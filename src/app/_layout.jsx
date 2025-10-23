import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { TaskProvider } from '../components/context/TaskProvider';

export default function Layout() {
  return (
    <TaskProvider>
      <Drawer
        screenOptions={{
          drawerStyle: {
            backgroundColor: '#021123'
          },
          drawerLabelStyle:{
            color: '#fff'
          },
          headerStyle:{
             backgroundColor: '#021123'
          },
          headerTintColor: '#fff'
        }}
      >
        <Drawer.Screen
          name='index'
          options={{
            headerShown: false,
            drawerItemStyle: {display: 'none'}
          }}
        />
        <Drawer.Screen
          name='pomodoro'
          options={{
            drawerLabel: 'Timer',
            title: ''
          }}
        />
        <Drawer.Screen
          name='task/index'
          options={{
            drawerLabel: 'Lista de Tarefas',
            title: ''
          }}
        />
        <Drawer.Screen
          name='add-task/index'
          options={{
            drawerItemStyle: {display: 'none'},
            title: '',
            headerLeft: () => {
              return <Ionicons
                name='arrow-back'
                size={24}
                color='#fff'
                style={{marginLeft: 16}}
                onPress={() => router.navigate('/task')}
              />
            }
          }}
        />
      </Drawer>
    </TaskProvider>
  );
}
