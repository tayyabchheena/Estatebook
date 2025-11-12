import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { List, Avatar, Divider, Card } from 'react-native-paper';

const SeetingScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Profile Card */}
      <Card style={styles.profileCard}>
        <View style={styles.profileRow}>
          <View style={styles.profileTextContainer}>
            <Text style={styles.profileTitle}>Estate Book</Text>
            <Text style={styles.profileSubtitle}>View and edit Profile</Text>
          </View>
          <Avatar.Image
            size={70}
            style={styles.avatar}
            source={{
              uri:
                'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAoHCBUVFRgSFRUYGRgYGBgYGBwZGBoYGBgYGBwZGRgYGBgcIS4lHB4rHxkaJjgmKy8xNTU1GiQ9QDs0Py40NTEBDAwMEA8QHhISHjQrJCw0NDQ0MTQ0NDQ0MTQ0NDQ0NDQ0NDQ0NDQ0NDE0NDQ0NDE0NDQ0NDQ0NDE0NDQ0NDQ0NP/AABEIARIAuAMBIgACEQEDEQH/...'
            }}
          />
        </View>
      </Card>

      {/* Options Card */}
      <Card style={styles.optionsCard}>
        <List.Section>
          <List.Item
            title="Your Saved Items"
            right={props => <List.Icon {...props} icon="heart" />}
            titleStyle={styles.listTitle}
            onPress={() => navigation.navigate('Your Saved Items')}
          />
          <Divider />
          <List.Item
            title="Submit Your Office"
            right={props => <List.Icon {...props} icon="plus" />}
            titleStyle={styles.listTitle}
            onPress={() => navigation.navigate('Submit Your Office')}
          />
          <Divider />
          <List.Item
            title="Share to Your Friends"
            right={props => <List.Icon {...props} icon="share" />}
            titleStyle={styles.listTitle}
          />
          <Divider />
          <List.Item
            title="List your Property"
            right={props => <List.Icon {...props} icon="cart-arrow-down" />}
            titleStyle={styles.listTitle}
          />
          <Divider />
          <List.Item
            title="Help & Support"
            right={props => <List.Icon {...props} icon="account" />}
            titleStyle={styles.listTitle}
          />
          <Divider />
          <List.Item
            title="About Us"
            right={props => <List.Icon {...props} icon="alert-circle" />}
            titleStyle={styles.listTitle}
            onPress={() => navigation.navigate('About Us')}
          />
        </List.Section>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    padding: 16,
    marginTop: '30%'
  },
  profileCard: {
    borderRadius: 16,
    elevation: 4,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fff',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileTextContainer: {
    flex: 1,
  },
  profileTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#EA4335',
  },
  profileSubtitle: {
    fontSize: 16,
    color: '#333',
    marginTop: 4,
  },
  avatar: {
    backgroundColor: 'transparent',
  },
  optionsCard: {
    borderRadius: 16,
    elevation: 3,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  listTitle: {
    fontSize: 18,
  },
});

export default SeetingScreen;
