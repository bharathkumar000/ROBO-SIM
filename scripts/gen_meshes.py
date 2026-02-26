def generate_wedge_obj(filename):
    # vertices for a wedge/triangle prism
    vertices = [
        "v -0.05 0.125 -0.01", # 0
        "v -0.05 -0.125 -0.01", # 1
        "v 0.05 -0.125 -0.01", # 2
        "v 0.05 0.125 -0.01", # 3
        "v -0.05 0.125 0.01", # 4 (peak)
        "v -0.05 -0.125 0.01", # 5 (peak)
    ]
    
    # faces
    faces = [
        "f 1 2 3 4", # Bottom
        "f 5 6 2 1", # Front slope
        "f 4 3 6 5", # Top slope (if any, but here it's a peak)
        "f 1 4 5",    # Side 1
        "f 2 6 3"     # Side 2
    ]
    
    # Actually, a simple wedge 
    # Front base: (0.05, -0.125, -0.01), (0.05, 0.125, -0.01)
    # Back base: (-0.05, -0.125, -0.01), (-0.05, 0.125, -0.01)
    # Peak (back top): (-0.05, -0.125, 0.01), (-0.05, 0.125, 0.01)
    
    obj_content = "# Wedge Mesh\n"
    obj_content += "\n".join(vertices) + "\n"
    obj_content += "f 1 2 3 4\n" # back face
    obj_content += "f 5 6 2 1\n" # bottom face
    obj_content += "f 3 2 6\n" # side
    obj_content += "f 1 4 5\n" # side
    obj_content += "f 4 3 6 5\n" # slope
    
    with open(filename, 'w') as f:
        f.write(obj_content)
    print(f"Generated {filename}")

if __name__ == "__main__":
    import os
    os.makedirs('model/meshes', exist_ok=True)
    generate_wedge_obj('model/meshes/wedge.obj')
