import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";

export default function App() {
  const skills = [
    "React Native",
    "Expo",
    "TypeScript",
    "Node.js",
    ".NET",
    "PostgreSQL",
    "MySQL",
    "Git",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <Text style={styles.logo}>
            GLaDOS AI
          </Text>

          <Text style={styles.headerSubtitle}>
            Assistente Inteligente para Tecnologia
          </Text>
        </View>

        {/* HERO */}

        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            Desenvolvendo o Futuro com Inteligência Artificial
          </Text>

          <Text style={styles.heroText}>
            Especializada em desenvolvimento mobile,
            aplicações web, APIs REST, bancos de dados
            e arquitetura moderna de software.
          </Text>

          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>
              Iniciar Conversa
            </Text>
          </Pressable>
        </View>

        {/* ESTATÍSTICAS */}

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              25+
            </Text>

            <Text style={styles.statLabel}>
              Tecnologias
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              24/7
            </Text>

            <Text style={styles.statLabel}>
              Disponível
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              100%
            </Text>

            <Text style={styles.statLabel}>
              Digital
            </Text>
          </View>
        </View>

        {/* SOBRE */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Sobre a IA
          </Text>

          <Text style={styles.paragraph}>
            Sou uma inteligência artificial criada para
            auxiliar estudantes, desenvolvedores e equipes
            técnicas. Meu objetivo é transformar problemas
            complexos em soluções simples, seguras e
            escaláveis.
          </Text>

          <Text style={styles.paragraph}>
            Posso ajudar em programação, resolução de bugs,
            modelagem de banco de dados, integração entre
            sistemas e boas práticas de desenvolvimento.
          </Text>
        </View>

        {/* HABILIDADES */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Tecnologias
          </Text>

          <View style={styles.skillsContainer}>
            {skills.map((skill) => (
              <View
                key={skill}
                style={styles.skillBadge}
              >
                <Text style={styles.skillText}>
                  {skill}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* CARDS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Habilidades
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Desenvolvimento Mobile
            </Text>

            <Text style={styles.cardText}>
              Aplicativos Android e iOS com React
              Native e Expo.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Desenvolvimento Web
            </Text>

            <Text style={styles.cardText}>
              Sistemas modernos utilizando React,
              TypeScript e APIs REST.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Banco de Dados
            </Text>

            <Text style={styles.cardText}>
              PostgreSQL, MySQL, SQL Server,
              consultas e modelagem.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              DevOps
            </Text>

            <Text style={styles.cardText}>
              Git, GitHub, integração contínua
              e automação.
            </Text>
          </View>
        </View>

        {/* PROJETOS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Projetos e Soluções
          </Text>

          <View style={styles.projectCard}>
            <Text style={styles.projectTitle}>
              Aplicativos Mobile
            </Text>

            <Text style={styles.projectDescription}>
              Desenvolvimento de aplicativos
              modernos e performáticos.
            </Text>
          </View>

          <View style={styles.projectCard}>
            <Text style={styles.projectTitle}>
              Sistemas Empresariais
            </Text>

            <Text style={styles.projectDescription}>
              Estruturas escaláveis para equipes
              e organizações.
            </Text>
          </View>
        </View>

        {/* CONTATO */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Contato
          </Text>

          <Text style={styles.paragraph}>
            Estou disponível para auxiliar em
            dúvidas técnicas, desenvolvimento
            de software e aprendizado contínuo.
          </Text>

          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>
              Falar com a IA
            </Text>
          </Pressable>
        </View>

        {/* FOOTER */}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            GLaDOS AI
          </Text>

          <Text style={styles.footerText}>
            Inteligência Artificial voltada para
            programação e tecnologia.
          </Text>

          <Text style={styles.footerCopyright}>
            © 2026 Todos os direitos reservados
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const PRIMARY = "#38BDF8";
const BG = "#0F172A";
const SURFACE = "#1E293B";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  header: {
    backgroundColor: "#111827",
    paddingTop: 40,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },

  logo: {
    fontSize: 34,
    color: PRIMARY,
    fontWeight: "bold",
  },

  headerSubtitle: {
    color: "#CBD5E1",
    marginTop: 6,
  },

  hero: {
    padding: 30,
    alignItems: "center",
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 36,
    textAlign: "center",
    fontWeight: "bold",
  },

  heroText: {
    color: "#CBD5E1",
    textAlign: "center",
    marginTop: 16,
    lineHeight: 24,
    fontSize: 16,
  },

  button: {
    backgroundColor: PRIMARY,
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  statCard: {
    backgroundColor: SURFACE,
    width: 100,
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
  },

  statNumber: {
    color: PRIMARY,
    fontSize: 22,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#CBD5E1",
    marginTop: 4,
    fontSize: 12,
  },

  section: {
    paddingHorizontal: 24,
    paddingVertical: 22,
  },

  sectionTitle: {
    color: PRIMARY,
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
  },

  paragraph: {
    color: "#E2E8F0",
    lineHeight: 24,
    marginBottom: 12,
  },

  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  skillBadge: {
    backgroundColor: SURFACE,
    borderRadius: 40,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 10,
    marginBottom: 10,
  },

  skillText: {
    color: PRIMARY,
    fontWeight: "600",
  },

  card: {
    backgroundColor: SURFACE,
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },

  cardTitle: {
    color: PRIMARY,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  cardText: {
    color: "#E2E8F0",
    lineHeight: 22,
  },

  projectCard: {
    backgroundColor: SURFACE,
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },

  projectTitle: {
    color: PRIMARY,
    fontSize: 18,
    fontWeight: "bold",
  },

  projectDescription: {
    color: "#CBD5E1",
    marginTop: 8,
  },

  footer: {
    marginTop: 30,
    backgroundColor: "#020617",
    padding: 30,
    alignItems: "center",
  },

  footerTitle: {
    color: PRIMARY,
    fontSize: 22,
    fontWeight: "bold",
  },

  footerText: {
    color: "#CBD5E1",
    textAlign: "center",
    marginTop: 8,
  },

  footerCopyright: {
    color: "#94A3B8",
    marginTop: 15,
    fontSize: 12,
  },
});