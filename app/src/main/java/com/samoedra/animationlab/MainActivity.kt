package com.samoedra.animationlab

import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Ink = Color(0xFF10101A)
private val Panel = Color(0xFF1C1C2B)
private val Purple = Color(0xFF9475FF)
private val Muted = Color(0xFFAAA9BD)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { SamoedraApp() }
    }
}

data class LabFeature(val icon: String, val title: String, val subtitle: String)

@Composable
fun SamoedraApp() {
    var selectedTab by remember { mutableStateOf("Beranda") }
    var showCreate by remember { mutableStateOf(false) }
    val context = LocalContext.current

    val features = listOf(
        LabFeature("✦", "Generator Ide", "Temukan ide Shorts"),
        LabFeature("▤", "AI Script", "Susun cerita dan narasi"),
        LabFeature("▦", "Storyboard", "Rancang setiap adegan"),
        LabFeature("◈", "Karakter & Dunia", "Jaga konsistensi visual"),
        LabFeature("♫", "Voice Studio", "Rencanakan narasi suara"),
        LabFeature("▶", "Video Editor", "Rakit video vertikal")
    )

    MaterialTheme(colorScheme = darkColorScheme(
        background = Ink, surface = Panel, primary = Purple,
        onBackground = Color.White, onSurface = Color.White
    )) {
        Scaffold(
            containerColor = Ink,
            bottomBar = {
                NavigationBar(containerColor = Panel, contentColor = Color.White) {
                    listOf("Beranda", "Proyek", "Galeri", "Setelan").forEach { tab ->
                        NavigationBarItem(
                            selected = selectedTab == tab,
                            onClick = { selectedTab = tab },
                            icon = { Text(when(tab) { "Beranda" -> "⌂"; "Proyek" -> "▣"; "Galeri" -> "▧"; else -> "⚙" }) },
                            label = { Text(tab) },
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = Purple,
                                selectedTextColor = Purple,
                                indicatorColor = Purple.copy(alpha = 0.16f),
                                unselectedTextColor = Muted
                            )
                        )
                    }
                }
            }
        ) { padding ->
            if (showCreate) {
                CreateProjectScreen(
                    modifier = Modifier.padding(padding),
                    onBack = { showCreate = false },
                    onGenerate = { topic, language, style ->
                        Toast.makeText(context, "Proyek disiapkan: $topic", Toast.LENGTH_LONG).show()
                        showCreate = false
                        selectedTab = "Proyek"
                    }
                )
            } else {
                when (selectedTab) {
                    "Beranda" -> HomeScreen(
                        modifier = Modifier.padding(padding),
                        features = features,
                        onCreate = { showCreate = true },
                        onFeature = { name ->
                            Toast.makeText(context, "$name akan hadir pada tahap berikutnya.", Toast.LENGTH_SHORT).show()
                        }
                    )
                    "Proyek" -> SimpleScreen("Proyek Saya", "Proyek animasi yang kamu buat akan tampil di sini.")
                    "Galeri" -> SimpleScreen("Galeri Hasil", "Video MP4 hasil produksi akan tersimpan di sini.")
                    else -> SimpleScreen("Pengaturan", "Bahasa • Kualitas video • Penyimpanan • Tentang aplikasi")
                }
            }
        }
    }
}

@Composable
fun HomeScreen(
    modifier: Modifier = Modifier,
    features: List<LabFeature>,
    onCreate: () -> Unit,
    onFeature: (String) -> Unit
) {
    Column(
        modifier.fillMaxSize().padding(horizontal = 20.dp).padding(top = 28.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        Text("SAMOEDRA", color = Purple, fontSize = 13.sp, fontWeight = FontWeight.Bold, letterSpacing = 3.sp)
        Text("ANIMATION LAB", color = Color.White, fontSize = 27.sp, fontWeight = FontWeight.ExtraBold)
        Text("Studio animasi AI dalam genggamanmu.", color = Muted, fontSize = 14.sp)

        Box(
            Modifier.fillMaxWidth().background(
                Brush.linearGradient(listOf(Color(0xFF392C68), Color(0xFF202044), Color(0xFF25243A))),
                RoundedCornerShape(22.dp)
            ).padding(20.dp)
        ) {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text("IDE JADI ANIMASI", color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                Text("Mulai dari sebuah ide. Rancang cerita, adegan, suara, hingga video Shorts.", color = Color(0xFFD8D3F1), fontSize = 13.sp)
                Button(onClick = onCreate, colors = ButtonDefaults.buttonColors(containerColor = Purple)) {
                    Text("＋  Buat Animasi Baru", color = Color.White)
                }
            }
        }

        Text("STUDIO", color = Muted, fontSize = 12.sp, fontWeight = FontWeight.Bold, letterSpacing = 2.sp)
        LazyVerticalGrid(
            columns = GridCells.Fixed(2),
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            contentPadding = PaddingValues(bottom = 16.dp)
        ) {
            items(features) { feature ->
                Column(
                    Modifier.fillMaxWidth().height(118.dp)
                        .background(Panel, RoundedCornerShape(17.dp))
                        .clickable { onFeature(feature.title) }
                        .padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    Text(feature.icon, color = Purple, fontSize = 24.sp)
                    Text(feature.title, color = Color.White, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                    Text(feature.subtitle, color = Muted, fontSize = 11.sp)
                }
            }
        }
    }
}

@Composable
fun CreateProjectScreen(
    modifier: Modifier = Modifier,
    onBack: () -> Unit,
    onGenerate: (String, String, String) -> Unit
) {
    var topic by remember { mutableStateOf("") }
    var language by remember { mutableStateOf("Indonesia + English") }
    var style by remember { mutableStateOf("Mixed / Adaptif") }

    Column(
        modifier.fillMaxSize().padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Text("← Kembali", color = Purple, modifier = Modifier.clickable { onBack() })
        Text("Buat Animasi", color = Color.White, fontSize = 26.sp, fontWeight = FontWeight.Bold)
        Text("Isi ide awal. Pengaturan produksi dapat disempurnakan nanti.", color = Muted)
        OutlinedTextField(
            value = topic, onValueChange = { topic = it },
            label = { Text("Topik atau ide cerita") },
            placeholder = { Text("Contoh: Mengapa es mengapung?") },
            modifier = Modifier.fillMaxWidth(),
            minLines = 3,
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = Purple, focusedLabelColor = Purple,
                unfocusedTextColor = Color.White, focusedTextColor = Color.White
            )
        )
        Text("Bahasa", color = Color.White, fontWeight = FontWeight.SemiBold)
        listOf("Indonesia", "English", "Indonesia + English").forEach {
            Row(verticalAlignment = Alignment.CenterVertically) {
                RadioButton(selected = language == it, onClick = { language = it }, colors = RadioButtonDefaults.colors(selectedColor = Purple))
                Text(it, color = Color.White)
            }
        }
        Text("Gaya visual", color = Color.White, fontWeight = FontWeight.SemiBold)
        listOf("Mixed / Adaptif", "3D Cartoon", "Realistic 3D", "Science Visual").forEach {
            Row(verticalAlignment = Alignment.CenterVertically) {
                RadioButton(selected = style == it, onClick = { style = it }, colors = RadioButtonDefaults.colors(selectedColor = Purple))
                Text(it, color = Color.White)
            }
        }
        Spacer(Modifier.weight(1f))
        Button(
            onClick = { if (topic.isNotBlank()) onGenerate(topic, language, style) },
            enabled = topic.isNotBlank(),
            modifier = Modifier.fillMaxWidth().height(52.dp),
            colors = ButtonDefaults.buttonColors(containerColor = Purple)
        ) { Text("Siapkan Proyek", fontWeight = FontWeight.Bold) }
        Text("Catatan: generator AI belum tersambung pada starter ini.", color = Muted, fontSize = 11.sp)
    }
}

@Composable
fun SimpleScreen(title: String, description: String) {
    Column(
        Modifier.fillMaxSize().padding(24.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(title, color = Color.White, fontSize = 26.sp, fontWeight = FontWeight.Bold)
        Text(description, color = Muted)
    }
}
