import { Tabs, usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const tabs = [
  { name: 'index', href: '/', title: 'Home', icon: 'H' },
  { name: 'homecam', href: '/homecam', title: 'Cam', icon: 'C' },
  { name: 'health', href: '/health', title: 'Health', icon: '+' },
  { name: 'alerts', href: '/alerts', title: 'Alerts', icon: '!' },
  { name: 'profile', href: '/profile', title: 'Profile', icon: 'P' },
] as const;

export default function AppTabs() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
        }}>
        {tabs.map((tab) => (
          <Tabs.Screen key={tab.name} name={tab.name} options={{ title: tab.title }} />
        ))}
      </Tabs>
      <WebTabBar />
    </>
  );
}

function WebTabBar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => {
        const isFocused = tab.href === '/' ? pathname === '/' : pathname === tab.href;

        return (
          <Pressable
            key={tab.name}
            onPress={() => router.push(tab.href)}
            style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
            <View style={[styles.iconBadge, isFocused && styles.iconBadgeFocused]}>
              <Text style={[styles.iconText, isFocused && styles.iconTextFocused]}>{tab.icon}</Text>
            </View>
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>{tab.title}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 10,
    bottom: 16,
    width: 360,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1DDC9',
    borderRadius: 22,
    minHeight: 70,
    paddingVertical: 8,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
  },
  tabButton: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  pressed: {
    opacity: 0.72,
  },
  iconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF8EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeFocused: {
    backgroundColor: '#C87445',
  },
  iconText: {
    color: '#9B5A35',
    fontSize: 12,
    fontWeight: '900',
  },
  iconTextFocused: {
    color: '#FFFFFF',
  },
  tabLabel: {
    color: '#75675F',
    fontSize: 10,
    fontWeight: '800',
  },
  tabLabelFocused: {
    color: '#35261F',
  },
});
