import { Text, View, StyleSheet, FlatList } from "react-native";

import products from '@/data/products.json' 

import ProductCard from '@/component/productCard'

export default function Index() {
  return (
    <View style={styles.container}>


<View style={{width:"100%", marginLeft: 50}}>
  <Text style={{fontSize: 25 }}>🛒 รายการสินค้า</Text>
</View>


      <FlatList
      // ข้อมูลมาจากไหน
data={products}

      //คีย์หลักคืออะไร
keyExtractor={(item) => item.id}

      //ใช้ uri เเบบไหนเเสดงผล
renderItem={({item}) => (
<ProductCard 
id={item.id} 
name={item.name} 
price={item.price} 
image={item.image}
type={item.type}
stock={item.stock}
 />
)}

style={{width: "90%"}}


      />

<Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
