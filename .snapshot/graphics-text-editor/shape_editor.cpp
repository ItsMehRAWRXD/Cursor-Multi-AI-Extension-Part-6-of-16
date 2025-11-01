#include "graphics_wrapper.h"
#include <math.h>

struct ShapeEditor {
    int shape_type = 0;  // 0=cube, 1=triangle, 2=sphere, 3=cylinder
    float rotation = 0.0f;
    int faces = 6;
} shape;

void GraphicsWrapper::render_shape_editor() {
    glEnable(GL_DEPTH_TEST);
    glLoadIdentity();
    glTranslatef(width/2, height/2, -2.0f);
    glRotatef(shape.rotation, 0, 1, 0);
    
    switch(shape.shape_type) {
        case 0: render_cube_faces(); break;
        case 1: render_triangle_faces(); break;
        case 2: render_sphere_faces(); break;
        case 3: render_cylinder_faces(); break;
    }
    
    glDisable(GL_DEPTH_TEST);
}

void GraphicsWrapper::render_triangle_faces() {
    // 4 triangular faces (tetrahedron)
    Color colors[4] = {{1,0.8,0.8,0.9}, {0.8,1,0.8,0.9}, {0.8,0.8,1,0.9}, {1,1,0.8,0.9}};
    
    for(int i = 0; i < 4; i++) {
        glColor4f(colors[i].r, colors[i].g, colors[i].b, colors[i].a);
        glBegin(GL_TRIANGLES);
        
        float angle = i * M_PI / 2;
        glVertex3f(cos(angle), sin(angle), 1);
        glVertex3f(cos(angle + 2.09), sin(angle + 2.09), 1);
        glVertex3f(0, 0, -1);
        
        glEnd();
    }
}

void GraphicsWrapper::render_sphere_faces() {
    // Sphere with text mapped to surface
    for(int lat = 0; lat < 10; lat++) {
        for(int lon = 0; lon < 20; lon++) {
            float theta1 = lat * M_PI / 10;
            float theta2 = (lat + 1) * M_PI / 10;
            float phi1 = lon * 2 * M_PI / 20;
            float phi2 = (lon + 1) * 2 * M_PI / 20;
            
            glColor4f(0.8 + lat*0.02, 0.8 + lon*0.01, 1.0, 0.8);
            glBegin(GL_QUADS);
            glVertex3f(sin(theta1)*cos(phi1), cos(theta1), sin(theta1)*sin(phi1));
            glVertex3f(sin(theta1)*cos(phi2), cos(theta1), sin(theta1)*sin(phi2));
            glVertex3f(sin(theta2)*cos(phi2), cos(theta2), sin(theta2)*sin(phi2));
            glVertex3f(sin(theta2)*cos(phi1), cos(theta2), sin(theta2)*sin(phi1));
            glEnd();
        }
    }
}

void GraphicsWrapper::render_cylinder_faces() {
    // Cylinder with text wrapping around
    for(int i = 0; i < 12; i++) {
        float angle1 = i * 2 * M_PI / 12;
        float angle2 = (i + 1) * 2 * M_PI / 12;
        
        glColor4f(0.9, 0.9 - i*0.05, 0.9, 0.8);
        glBegin(GL_QUADS);
        glVertex3f(cos(angle1), -1, sin(angle1));
        glVertex3f(cos(angle2), -1, sin(angle2));
        glVertex3f(cos(angle2), 1, sin(angle2));
        glVertex3f(cos(angle1), 1, sin(angle1));
        glEnd();
    }
}

void GraphicsWrapper::cycle_shape() {
    shape.shape_type = (shape.shape_type + 1) % 4;
}