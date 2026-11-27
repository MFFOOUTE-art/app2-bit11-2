import {View, Text, Image, StyleSheet} from 'react-native'

type ProductCardProps = {
    id: string,
    name: string,
    price: number,
    image: string,
    type: string,
    stock: number
}

export default function ProductCard({id, name, price, image, type, stock}:ProductCardProps){
    return(
<View style={cardStyle.box}>
    
    <Image source={{uri: image }} width={60} height={60} style={{borderRadius: 20}} />
    <View>
    <Text>{name}</Text>
    <Text>{type}</Text>
    <Text>{stock}</Text>
    </View>

    <View 
    style={{
        alignItems: "flex-end",
        flex: 1,
    }}
        >
        
        <Text style={{
            backgroundColor:"#A6A6A6",
            
            borderRadius: 15, 
            height: 40, width: 100, 
            textAlign: "center", 
            marginRight: 5, 
            paddingVertical: 10, 
            marginTop: 10,}}
            >{price}</Text>
    </View>
</View>
    )
}

const cardStyle = StyleSheet.create({
    box:{
        width: 380,
        backgroundColor: "#d6d6d6c9",
        flexDirection: "row",
        margin: 10,
        gap: 10,
        borderRadius: 20,
    }
})