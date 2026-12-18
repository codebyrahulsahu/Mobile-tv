plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.vistaar.tv"
    compileSdk = 34
    defaultConfig {
        applicationId = "com.vistaar.tv"
        minSdk = 23
        targetSdk = 34
        versionCode = 5
        versionName = "0.5"
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}

dependencies {
    implementation("androidx.media3:media3-exoplayer:1.3.1")
    implementation("androidx.media3:media3-exoplayer-hls:1.3.1")
    implementation("androidx.media3:media3-exoplayer-dash:1.3.1")
    implementation("androidx.media3:media3-ui:1.3.1")
    implementation("com.squareup.okhttp3:okhttp:4.12.0")
    implementation("androidx.recyclerview:recyclerview:1.3.2")
    implementation("com.google.zxing:core:3.5.3")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20231013")
}

tasks.register<Sync>("syncMobileWebAssets") {
    from(rootProject.file("index.html"))
    from(rootProject.file("app.js"))
    from(rootProject.file("styles.css"))
    into(layout.projectDirectory.dir("src/main/assets/mobile"))
}

tasks.named("preBuild") {
    dependsOn("syncMobileWebAssets")
}
