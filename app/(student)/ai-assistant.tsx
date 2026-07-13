import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { AI_RESPONSES, AI_SUGGESTIONS } from '../../constants/demoData';

type Message = { id: string; role: 'user' | 'ai'; text: string; time: string };

const INITIAL: Message[] = [
  {
    id: '0', role: 'ai',
    text: '👋 Hello Aryan! I\'m your AI Study Assistant.\n\nI can help you:\n• Explain homework topics\n• Summarize chapters\n• Solve math problems\n• Give study tips\n\nTap a suggestion below or type your question!',
    time: 'Now',
  },
];

function now() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

export default function AIAssistantScreen() {
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: text.trim(), time: now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const response = AI_RESPONSES[text.trim()] ?? `That's a great question! 🤔\n\n"${text}" is an interesting topic. For now I can answer from our demo knowledge base. Try one of the suggested questions for a detailed answer!\n\n📚 Keep studying hard, Aryan!`;
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'ai', text: response, time: now() };
      setMessages((prev) => [...prev, aiMsg]);
      setTyping(false);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.aiInfo}>
          <View style={styles.aiAvatar}>
            <Text style={{ fontSize: 18 }}>🤖</Text>
          </View>
          <View>
            <Text style={styles.aiName}>AI Study Assistant</Text>
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Online</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={() => setMessages(INITIAL)} style={styles.clearBtn}>
          <MaterialIcons name="refresh" size={20} color={Colors.textMuted} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={styles.chatArea}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.bubbleRow, msg.role === 'user' && styles.bubbleRowUser]}>
            {msg.role === 'ai' && (
              <View style={styles.smallAvatar}>
                <Text style={{ fontSize: 12 }}>🤖</Text>
              </View>
            )}
            <View style={[styles.bubble, msg.role === 'user' ? styles.userBubble : styles.aiBubble]}>
              <Text style={[styles.bubbleText, msg.role === 'user' && { color: Colors.white }]}>{msg.text}</Text>
              <Text style={[styles.timeText, msg.role === 'user' && { color: 'rgba(255,255,255,0.6)' }]}>{msg.time}</Text>
            </View>
          </View>
        ))}

        {typing && (
          <View style={styles.bubbleRow}>
            <View style={styles.smallAvatar}><Text style={{ fontSize: 12 }}>🤖</Text></View>
            <View style={styles.aiBubble}>
              <Text style={styles.bubbleText}>Thinking… ✨</Text>
            </View>
          </View>
        )}
        <View style={{ height: 10 }} />
      </ScrollView>

      {/* Suggestions */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.suggestionScroll} contentContainerStyle={styles.suggestionContent}>
        {AI_SUGGESTIONS.map((s) => (
          <TouchableOpacity key={s} style={styles.suggestionChip} onPress={() => sendMessage(s)}>
            <Text style={styles.suggestionText}>{s}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Input */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Ask anything about your studies..."
            placeholderTextColor={Colors.textDim}
            value={input}
            onChangeText={setInput}
            multiline
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(input)}
          />
          <TouchableOpacity
            style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]}
            onPress={() => sendMessage(input)}
            disabled={!input.trim()}>
            <MaterialIcons name="send" size={20} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: Spacing.md, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
    backgroundColor: Colors.bgCard,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgCardLight, borderRadius: Radius.sm },
  aiInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  aiAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.primary + '30', alignItems: 'center', justifyContent: 'center' },
  aiName: { ...Typography.bodySemi, color: Colors.text },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.green },
  onlineText: { ...Typography.tiny, color: Colors.green },
  clearBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },

  chatArea: { flex: 1, paddingHorizontal: Spacing.md, paddingTop: 12 },
  bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 12 },
  bubbleRowUser: { justifyContent: 'flex-end' },
  smallAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.primary + '22', alignItems: 'center', justifyContent: 'center' },
  bubble: { maxWidth: '80%', borderRadius: Radius.lg, padding: 12 },
  aiBubble: { backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border, borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
  bubbleText: { ...Typography.body, color: Colors.text, lineHeight: 20 },
  timeText: { ...Typography.tiny, color: Colors.textDim, marginTop: 6, alignSelf: 'flex-end' },

  suggestionScroll: { borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.bgCard },
  suggestionContent: { flexDirection: 'row', paddingHorizontal: Spacing.md, paddingVertical: 10, gap: 8 },
  suggestionChip: {
    backgroundColor: Colors.primary + '22', borderRadius: Radius.round,
    paddingHorizontal: 12, paddingVertical: 7,
    borderWidth: 1, borderColor: Colors.primary + '44',
  },
  suggestionText: { ...Typography.caption, color: Colors.primary, fontWeight: '600' },

  inputRow: {
    flexDirection: 'row', alignItems: 'flex-end', gap: 10,
    paddingHorizontal: Spacing.md, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: Colors.border,
    backgroundColor: Colors.bgCard,
  },
  input: {
    flex: 1, backgroundColor: Colors.bgInput, borderRadius: Radius.xl,
    borderWidth: 1, borderColor: Colors.border,
    paddingHorizontal: 16, paddingVertical: 12,
    ...Typography.body, color: Colors.text, maxHeight: 100,
  },
  sendBtn: {
    width: 46, height: 46, borderRadius: 23,
    backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center',
    ...Shadow.glow,
  },
  sendBtnDisabled: { backgroundColor: Colors.bgCardLight },
});
