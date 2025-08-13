import React, { useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Pressable,
  KeyboardAvoidingView, Platform, Animated, Easing, StyleSheet, ScrollView
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme';
import { useAuth } from '../state/useAuth';

export default function SignInModal({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const login = useAuth(s => s.login);

  const translateY = useRef(new Animated.Value(420)).current;
  useEffect(() => {
    Animated.timing(translateY, { toValue: 0, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, []);

  const close = () => {
    Animated.timing(translateY, { toValue: 420, duration: 180, easing: Easing.in(Easing.cubic), useNativeDriver: true })
      .start(() => navigation.goBack());
  };

  return (
    <KeyboardAvoidingView
      style={s.kav}                              // 👈 full screen
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0} // header yoksa 0–12 arası ideal
    >
      {/* Backdrop (sadece arkaya tıklayınca kapansın) */}
      <Pressable style={s.backdrop} onPress={close} />

      {/* Sheet */}
      <Animated.View style={[s.sheet, { paddingBottom: insets.bottom + 16, transform: [{ translateY }] }]}>
        <View style={s.handle} />
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: spacing.l, paddingBottom: 12 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={s.title}>Sign In</Text>
          <TextInput placeholder="Email" keyboardType="email-address" autoCapitalize="none" style={s.input} />
          <TextInput placeholder="Password" secureTextEntry style={[s.input, { marginBottom: 16 }]} />

          <TouchableOpacity
            onPress={() => { login(); close(); }}
            style={[s.btn, { backgroundColor: colors.primary }]}
            activeOpacity={0.9}
          >
            <Text style={s.btnTxt}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={close} style={[s.btn, { backgroundColor: '#eee', marginTop: 10 }]}>
            <Text style={[s.btnTxt, { color: '#222' }]}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  kav: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' }, // 👈 kritik
  backdrop: { ...StyleSheet.absoluteFillObject }, // tüm ekranı kaplar, sheet’in altında kalır
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 10,
    overflow: 'hidden',
  },
  handle: { alignSelf: 'center', width: 44, height: 4, borderRadius: 2, backgroundColor: '#ddd', marginBottom: 8 },
  title: { fontSize: 18, fontWeight: '800', marginBottom: spacing.m },
  input: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: '#e9e9e9', paddingHorizontal: 12, marginBottom: 10 },
  btn: { height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { color: '#fff', fontWeight: '800' },
});
