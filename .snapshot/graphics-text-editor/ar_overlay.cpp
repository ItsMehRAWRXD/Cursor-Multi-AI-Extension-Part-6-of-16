#include "graphics_wrapper.h"

struct AROverlay {
    float depth_layers[5] = {0.0f, -0.2f, -0.5f, -0.8f, -1.2f};  // Z-depth layers
    float head_tilt = 0.0f;                                        // Simulated head movement
    bool floating_ui = true;                                       // UI floats in 3D space
} ar;

void GraphicsWrapper::render_ar_overlay() {
    glEnable(GL_DEPTH_TEST);
    
    // Background layer (furthest back - desktop shows through)
    glTranslatef(0, 0, ar.depth_layers[4]);
    Color bg = {0.0f, 0.0f, 0.0f, 0.1f};  // Nearly transparent
    drawRect({0, 0, (float)width, (float)height}, bg);
    
    // Floating panels at different depths
    glLoadIdentity();
    glTranslatef(0, ar.head_tilt * 10, ar.depth_layers[2]);  // File explorer floats
    drawRect({20, 100, 200, 300}, {0.1f, 0.1f, 0.2f, 0.4f});
    
    glLoadIdentity(); 
    glTranslatef(0, 0, ar.depth_layers[1]);                   // Main editor closer
    drawRect(zones.text_area, {0.05f, 0.05f, 0.05f, 0.9f});
    
    glLoadIdentity();
    glTranslatef(0, -ar.head_tilt * 5, ar.depth_layers[0]);  // Cursor/selection closest
    if (cursor_visible) {
        drawCursor(cursor_pos, line_height, {1.0f, 1.0f, 1.0f, 1.0f});
    }
    
    glDisable(GL_DEPTH_TEST);
}

void GraphicsWrapper::simulate_head_movement(float tilt) {
    ar.head_tilt = tilt;  // Mouse Y movement simulates head tilt
}

void GraphicsWrapper::set_ar_depth(int layer, float depth) {
    if (layer >= 0 && layer < 5) ar.depth_layers[layer] = depth;
}