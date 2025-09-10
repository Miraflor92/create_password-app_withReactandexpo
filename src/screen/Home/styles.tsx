import { StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#247ba0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer:{
    flexDirection:'column',
    borderColor: '#1b98e0',
    borderWidth: 2,
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom:60,
    paddingTop:20,
    paddingBottom:20,
    backgroundColor:'#e8f1f2'
  },
  inputContainer:{
    width:'80%',
    alignItems:'center',
    flexDirection:'column',
  },
});


export default styles;
