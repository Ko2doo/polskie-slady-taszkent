package com.github.polskiesladytaszkent;

import android.os.Bundle;

import androidx.activity.EdgeToEdge;

import com.getcapacitor.BridgeActivity;

// Lock user font-size scaling
public class MainActivity extends BridgeActivity {

  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    // Capacitor 9 SystemBars ('native' insets) needs the activity to draw edge-to-edge
    EdgeToEdge.enable(this);

    getBridge().getWebView()
      .getSettings()
      .setTextZoom(100);
  }
}
