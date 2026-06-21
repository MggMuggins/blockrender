import {
    BoxGeometry,
    Color,
    Mesh,
    MeshStandardMaterial,
    Scene,
    Vector3 } from "three";
import { block_camera, set_block_lights, run_once_render } from "./utils";

export function parse_model(json: string): JsonModel {
    return JSON.parse(json)
}

interface JsonModel {
    parent: String;
    ambientocclusion: boolean;
    // textures: // Can have various keys, so I'm not sure how to type this
    elements: Array<JsonModelElement>;
}

interface JsonModelElement {
    from: Array<number>;
    to: Array<number>;
    rotation: {
        origin: Array<number>;
        axis: String;
        angle: number;
        rescale: boolean;
    };
    shade: boolean;
    faces: {
        up: JsonModelFace;
        down: JsonModelFace;
        north: JsonModelFace;
        south: JsonModelFace;
        east: JsonModelFace;
        west: JsonModelFace;
    }
}

interface JsonModelFace {
    uv: Array<number>;
    texture: String;
    cullface: String; // Not needed for this program
    rotation: number;
    tintindex: number;
}

// texture qualifier = model.texture.<texture_var>
interface JsonTexture {
    qualifier: string;
    image_data: URL;
}

export function render_json(models: Array<JsonModel>, textures: Array<JsonTexture>, canvas: HTMLCanvasElement) {
    let scene = new Scene();
    set_block_lights(scene);
    
    for (let element of models[0].elements) {
        let x = element.to[0] - element.from[0];
        let y = element.to[1] - element.from[1];
        let z = element.to[2] - element.from[2];
        
        let element_3d = new BoxGeometry(x, y, z);
        
        element_3d.translate(
            x / 2 - 8,
            y / 2 - 8,
            z / 2 - 8,
        );
        
        let material = new MeshStandardMaterial({ color: new Color("red") });
        
        scene.add(new Mesh(element_3d, material));
    }
    
    run_once_render(scene, block_camera(canvas), canvas)
}
