import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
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
          headerShown: false,
          drawerItemStyle: {display: 'none'}
        }}
      />


    </Drawer>
  );
}
