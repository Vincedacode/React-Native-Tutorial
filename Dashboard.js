import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

    const styles = StyleSheet.create({
        container:{
            flex: 1
        },
        header:{
            flex: 1,
            backgroundColor: "#ccc",
            justifyContent: "center",
            alignItems: "center"
        },
        content:{
            flex: 5,
            flexDirection: "row"
        },
        sidebar:{
            flex: 1,
            backgroundColor: "#aaa"
        },
        main:{
            flex: 3,
            backgroundColor: "#eee"
        },
        footer:{
            flex: 1,
            backgroundColor: "#ccc",
            justifyContent: "center",
            alignItems: "center"
        }
    })

export default function Dashboard() {

  return (
    <View style = {styles.container}>
      <View style = {styles.header}>
        <Text>Header</Text>
      </View>

      <View style = {styles.content}>
        <View style = {styles.sidebar}>
            <Text>Sidebar</Text>
        </View>

        <View style = {styles.main}>
            <Text>Main Content</Text>
        </View>

        
      </View>

      <View style = {styles.footer}>
            <Text>Footer</Text>
        </View>
    </View>
  )
}