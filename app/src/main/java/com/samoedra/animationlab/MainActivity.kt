package com.samoedra.animationlab

import android.annotation.SuppressLint
import android.content.ContentValues
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.FileOutputStream

class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.databaseEnabled = true
        webView.settings.allowFileAccess = false
        webView.settings.allowContentAccess = true
        webView.settings.mediaPlaybackRequiresUserGesture = false
        webView.addJavascriptInterface(AndroidDownloadBridge(this), "SamoedraAndroid")
        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                if (uri.host == "nicksoas-maker.github.io") return false
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, uri))
                    true
                } catch (_: Exception) {
                    true
                }
            }
        }
        webView.webChromeClient = WebChromeClient()
        webView.setBackgroundColor(android.graphics.Color.rgb(8, 5, 16))
        setContentView(webView)

        if (savedInstanceState == null) {
            webView.loadUrl("https://nicksoas-maker.github.io/samoedra-animation-lab-/")
        } else {
            webView.restoreState(savedInstanceState)
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) webView.goBack() else finish()
            }
        })
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    override fun onDestroy() {
        webView.removeJavascriptInterface("SamoedraAndroid")
        webView.destroy()
        super.onDestroy()
    }
}

private class AndroidDownloadBridge(private val activity: ComponentActivity) {
    private var pendingName = "samoedra-file"
    private var pendingMime = "application/octet-stream"
    private var pendingBytes: ByteArrayOutputStream? = null

    @Synchronized
    @JavascriptInterface
    fun startSaveFile(fileName: String, mimeType: String) {
        pendingName = fileName.replace(Regex("[^A-Za-z0-9._-]"), "_").take(100).ifBlank { "samoedra-file" }
        pendingMime = mimeType.ifBlank { "application/octet-stream" }
        pendingBytes = ByteArrayOutputStream()
    }

    @Synchronized
    @JavascriptInterface
    fun appendSaveFileChunk(base64Chunk: String) {
        val stream = pendingBytes ?: return
        stream.write(Base64.decode(base64Chunk, Base64.DEFAULT))
    }

    @Synchronized
    @JavascriptInterface
    fun finishSaveFile() {
        val bytes = pendingBytes?.toByteArray() ?: return
        pendingBytes = null
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val values = ContentValues().apply {
                    put(MediaStore.Downloads.DISPLAY_NAME, pendingName)
                    put(MediaStore.Downloads.MIME_TYPE, pendingMime)
                    put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/SAMOEDRA")
                    put(MediaStore.Downloads.IS_PENDING, 1)
                }
                val uri = activity.contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                    ?: throw IllegalStateException("Tidak dapat membuat file unduhan")
                activity.contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                    ?: throw IllegalStateException("Tidak dapat menulis file")
                val ready = ContentValues().apply { put(MediaStore.Downloads.IS_PENDING, 0) }
                activity.contentResolver.update(uri, ready, null, null)
            } else {
                val folder = File(activity.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "SAMOEDRA")
                if (!folder.exists()) folder.mkdirs()
                FileOutputStream(File(folder, pendingName)).use { it.write(bytes) }
            }
            activity.runOnUiThread {
                Toast.makeText(activity, "File tersimpan: Download/SAMOEDRA/$pendingName", Toast.LENGTH_LONG).show()
            }
        } catch (error: Exception) {
            activity.runOnUiThread {
                Toast.makeText(activity, "Gagal menyimpan file: ${error.message}", Toast.LENGTH_LONG).show()
            }
        }
    }
}
