import { FlatList, StyleSheet, Text, View } from 'react-native'

const employees = [
  { id: 1, name: 'Nagy János', city: 'Szeged', salary: 395, positionId: 1 },
  { id: 2, name: 'Kovács Anna', city: 'Szolnok', salary: 420, positionId: 2 },
  { id: 3, name: 'Szabó Gábor', city: 'Pécs', salary: 380, positionId: 3 },
  { id: 4, name: 'Tóth Eszter', city: 'Debrecen', salary: 410, positionId: 1 },
  { id: 5, name: 'Horváth Péter', city: 'Győr', salary: 390, positionId: 2 },
  { id: 6, name: 'Varga Diána', city: 'Miskolc', salary: 405, positionId: 3 },
  { id: 7, name: 'Kiss Éva', city: 'Szombathely', salary: 395, positionId: 1 },
  { id: 8, name: 'Molnár Ferenc', city: 'Kecskemét', salary: 415, positionId: 2 },
  { id: 9, name: 'Németh Lili', city: 'Sopron', salary: 385, positionId: 3 },
  { id: 10, name: 'Farkas Henrik', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
  { id: 11, name: 'Balogh Anna', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
  { id: 12, name: 'Papp Mária', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
  { id: 13, name: 'Takács Dávid', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
  { id: 14, name: 'Juhász György', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
  { id: 15, name: 'Lakatos Júlia', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
  { id: 16, name: 'Oláh Iván', city: 'Zalaegerszeg', salary: 400, positionId: 1 },
]
 
const positions = [
  { id: 1, name: 'fejlesztő' },
  { id: 2, name: 'tervező' },
  { id: 3, name: 'üzemeltető' },
  { id: 4, name: 'tesztelő' },
  { id: 5, name: 'takarító' },
]

const Body = () => {
  return (
    <View style={styles.container}>
      <Text>Dolgozók</Text>
        <FlatList
            data={employees}
            renderItem={({item}) => (
                <View style={styles.itemView}>
                    <View style={styles.infoBlock}>
                        <Text style={styles.name}>{item.name}</Text>
                        <View style={styles.metaRow}>
                            <Text style={styles.position}>
                                {positions[item.positionId].name ?? `${item.positionId}`}
                            </Text>
                            <Text style={styles.dot}>•</Text>
                            <Text style={styles.city}>{item.city}</Text>


                        </View>
                    </View>
                    <View style={styles.salaryBox}>
                        <Text style={styles.salaryValue}>{item.salary}</Text>
                        <Text style={styles.salaryCurrency}>LTC</Text>
                    </View>
                </View>
            )}
        />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'lightblue',
        paddingHorizontal: 20,
        flex: 1,
    },
    itemView: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: 'black',
        borderRadius: 8,
        padding: 15,
        margin: 5,
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: 'violet',
        shadowRadius: 5,


    },
    infoBlock: {
        marginRight: 10,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: 'black',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 15,
        backgroundColor: 'aliceblue'

    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderStyle: 'dotted',
        borderColor: 'black',
        // borderRadius: 8,
        margin: 3,
        padding: 3,
        marginTop: 12
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        borderWidth: 1,
        borderStyle: 'dotted',
        borderColor: 'black',
        // borderRadius: 8,
        margin: 3,
        padding: 3,
        
    },
    salaryBox: {
        margin: 5,
        flexDirection: 'row',
        backgroundColor: 'aliceblue',
        borderColor: 'black',
        borderStyle: 'dashed',
        borderWidth: 1,
        borderRadius: 8,
        paddingVertical: 34,
        paddingHorizontal: 10,
        
    },
    salaryValue: {
        fontSize: 20,
        fontWeight: 'bold',
        
    },
    salaryCurrency: {
        fontSize: 15,
        margin: 5,
    },
    position: {
        color: 'darkred',
        fontSize: 15,
    },
    dot: {
        marginHorizontal: 5,
        fontSize: 15,
    },
    city: {
        color: 'darkslategrey',
        fontSize: 15,

    },

})