import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { useAuth } from '../state/useAuth';
import { useNavigation } from '@react-navigation/native';

export default function AuthHero() {
  const { isLoggedIn, stars } = useAuth();
  const nav = useNavigation<any>();
  return isLoggedIn
    ? <LoyaltyBanner stars={stars} onPressDetails={() => nav.navigate('Loyalty')} />
    : <GuestBanner onJoin={() => nav.navigate('Register')} onSignIn={() => nav.navigate('SignIn')} />;
}

/* ----------------- GUEST (Join + Sign In) ----------------- */
function GuestBanner({ onJoin, onSignIn }: { onJoin: () => void; onSignIn: () => void }) {
  return (
    <View style={s.wrapper}>
      <LinearGradient
        colors={['#F3C056', '#E4A828']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.banner}
      >
        {/* Sol/sağ “0/5 – Star balance” alanları (görseldeki gibi) */}
        <View style={s.rowSplit}>
          <MiniProgress icon="cafe" label="Star balance" value="0 (0 free drinks)" />
          <View style={s.divider} />
          <MiniProgress icon="pizza" label="Star balance" value="0 (0 free snacks)" />
        </View>
      </LinearGradient>

      {/* Alt beyaz kart: Join / Sign In */}
      <View style={s.ctaCard}>
        <TouchableOpacity onPress={onJoin} style={[s.ctaBtn, s.btnPrimary]} activeOpacity={0.9}>
          <Text style={s.btnPrimaryText}>Join Now</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onSignIn} style={[s.ctaBtn, s.btnDark]} activeOpacity={0.9}>
          <Text style={s.btnDarkText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ----------------- LOGGED IN (Loyalty) ----------------- */
function LoyaltyBanner({ stars, onPressDetails }: { stars: number; onPressDetails: () => void }) {
  const free = Math.floor(stars / 5);
  const toNext = 5 - (stars % 5 || 5);

  return (
    <View style={s.wrapper}>
      <LinearGradient
        colors={['#F3C056', '#E4A828']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.banner}
      >
        <View style={s.loRow}>
          <View style={s.bigIcon}>
            <Ionicons name="star" size={40} color="#FFD700" />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={s.heroTitle}>Star balance</Text>
            <Text style={s.heroSub}>{stars} stars · {free} free drinks</Text>

            {/* progress bar */}
            <View style={s.progressBg}>
              <View style={[s.progressFg, { width: `${(stars % 5) * 20}%` }]} />
            </View>
            <Text style={s.nextText}>{toNext} to next reward</Text>
          </View>

          <TouchableOpacity onPress={onPressDetails} style={s.detailsBtn}>
            <Ionicons name="chevron-forward" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Alt beyaz kart: Loyalty kısa özet / Details */}
      <View style={s.ctaCard}>
        <TouchableOpacity onPress={onPressDetails} style={[s.ctaBtn, s.btnDark]} activeOpacity={0.9}>
          <Text style={s.btnDarkText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ----------------- Küçük progress hücresi ----------------- */
function MiniProgress({ icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <View style={s.splitCell}>
      <View style={s.ring}>
        <Ionicons name={icon} size={28} color="#fff" />
        <Text style={s.ringText}>0/5</Text>
      </View>
      <Text style={s.splitLabel}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
        <Ionicons name="star" size={14} color="#FFD700" />
        <Text style={s.splitSub}> {value}</Text>
      </View>
    </View>
  );
}

/* ----------------- Styles ----------------- */
const BANNER_HEIGHT = 160;

const s = StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.m,
    marginBottom: spacing.l,
  },
  banner: {
    height: BANNER_HEIGHT,
    borderRadius: radius.l,
    padding: spacing.m,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  // GUEST: ikiye bölünmüş alan
  rowSplit: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  splitCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    width: 72, height: 72, borderRadius: 36,
    borderWidth: 6, borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 8,
  },
  ringText: { color: '#fff', fontWeight: '800', marginTop: 4 },
  splitLabel: { color: '#fff', fontWeight: '700' },
  splitSub: { color: 'rgba(255,255,255,0.92)' },
  divider: { width: 1, height: '70%', backgroundColor: 'rgba(255,255,255,0.25)' },

  // LOGGED-IN
  loRow: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  bigIcon: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  heroSub: { color: 'rgba(255,255,255,0.92)', marginTop: 2 },
  progressBg: {
    height: 8, backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 6, overflow: 'hidden', marginTop: 8,
  },
  progressFg: { height: 8, backgroundColor: '#FFD700' },
  nextText: { color: 'rgba(255,255,255,0.92)', marginTop: 4, fontSize: 12 },
  detailsBtn: {
    width: 36, height: 36, borderRadius: 18,
    alignItems: 'center', justifyContent: 'center',
  },

  // Alt beyaz kart
  ctaCard: {
    marginTop: -24, // banner'ın alt kenarına otursun (yüzer kart etkisi)
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  ctaBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: { backgroundColor: colors.primary },
  btnPrimaryText: { color: '#fff', fontWeight: '800' },
  btnDark: { backgroundColor: '#171717' },
  btnDarkText: { color: '#fff', fontWeight: '800' },
});
