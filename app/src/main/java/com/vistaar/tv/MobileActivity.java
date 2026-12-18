package com.vistaar.tv;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/** Touch-first mobile experience; Android TV continues to use the native remote-friendly screens. */
public class MobileActivity extends Activity {
    private WebView webView;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        Store.INSTANCE.init(this);
        getWindow().setStatusBarColor(Color.rgb(14, 18, 21));
        getWindow().setNavigationBarColor(Color.rgb(14, 18, 21));

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(14, 18, 21));
        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(14, 18, 21));
        webView.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setAllowFileAccess(true);
        webView.getSettings().setAllowContentAccess(false);
        webView.getSettings().setSupportZoom(false);
        webView.getSettings().setBuiltInZoomControls(false);
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                view.evaluateJavascript("window.vistaarResume && window.vistaarResume()", null);
            }
        });
        webView.addJavascriptInterface(new MobileBridge(), "AndroidVistaar");
        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);
        webView.loadUrl("file:///android_asset/mobile/index.html");
    }

    private final class MobileBridge {
        @JavascriptInterface
        public boolean isLoggedIn() {
            Store.INSTANCE.init(MobileActivity.this);
            return Store.INSTANCE.getLoggedIn();
        }

        @JavascriptInterface
        public void signIn() {
            runOnUiThread(() -> startActivity(new Intent(MobileActivity.this, LoginActivity.class)
                    .putExtra("add", true)
                    .putExtra("returnMobile", true)));
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) webView.postDelayed(() -> {
            if (webView != null) webView.evaluateJavascript("window.vistaarResume && window.vistaarResume()", null);
        }, 180);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        webView.evaluateJavascript("window.vistaarBack ? window.vistaarBack() : false", value -> {
            if (!"true".equals(value)) MobileActivity.super.onBackPressed();
        });
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
