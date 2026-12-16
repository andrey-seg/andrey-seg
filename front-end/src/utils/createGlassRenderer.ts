import { glassShader } from "./glassShader";
import { sliceLetters } from "./sliceLetters";

export interface GlassRenderer {
    draw: (growth: Float32Array, sample: number) => void;
    dispose: () => void;
}

// Well-spread positions inside a pixel: averaging many of them removes jagged edges.
function halton(index: number, base: number): number {
    let fraction = 1;
    let result = 0;
    for (let rest = index; rest > 0; rest = Math.floor(rest / base)) {
        fraction /= base;
        result += fraction * (rest % base);
    }
    return result;
}

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
    const program = gl.createProgram();
    const sources = [
        { type: gl.VERTEX_SHADER, code: glassShader.vertex },
        { type: gl.FRAGMENT_SHADER, code: glassShader.fragment },
    ];
    for (const source of sources) {
        const shader = gl.createShader(source.type);
        if (!shader) {
            return null;
        }
        gl.shaderSource(shader, source.code);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

// Returns null when the browser cannot draw the glass, so the caller can show plain text.
export function createGlassRenderer(canvas: HTMLCanvasElement): GlassRenderer | null {
    const gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        // Each frame is blended with the previous ones, so they must be kept.
        preserveDrawingBuffer: true,
        // Without a real GPU this shader would freeze the page.
        failIfMajorPerformanceCaveat: true,
    });
    if (!gl) {
        return null;
    }

    const releaseContext = () => gl.getExtension("WEBGL_lose_context")?.loseContext();
    const program = createProgram(gl);
    if (!program) {
        releaseContext();
        return null;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const { centers, halfWidths } = sliceLetters();
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(gl.getUniformLocation(program, "res"), canvas.width, canvas.height);
    gl.uniform4fv(gl.getUniformLocation(program, "C"), centers);
    gl.uniform4fv(gl.getUniformLocation(program, "R"), halfWidths);
    const growthLocation = gl.getUniformLocation(program, "G");
    const jitterLocation = gl.getUniformLocation(program, "jit");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);

    return {
        draw(growth, sample) {
            gl.uniform1fv(growthLocation, growth);
            gl.blendColor(0, 0, 0, 1 / sample);
            gl.uniform2f(jitterLocation, halton(sample, 2) - 0.5, halton(sample, 3) - 0.5);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        },
        dispose: releaseContext,
    };
}
