import { OS, toolchains } from "./common.js";

const GCC_VERSIONS = ["14.4.0"];

const ROCM_FOR_GCC = {
  "14.4.0": ["7.13.0", "7.14.0"]
};

const AVAILABLE_MPI = {
  gcc: {
    "14.4.0": ["9.2.0", "9.2.2"]
  },
  rocm: {
    "7.13.0": ["9.2.0"],
    "7.14.0": ["9.2.2"]
  }
};

const CRAY_MPICH_SUBSTACK = {
  "9.2.0": {
    "cray-pmi": "6.1.18",
    libfabric: "2.3.1",
    shs: "14.0.1"
  },
  "9.2.2": {
    "cray-pmi": "6.1.18",
    libfabric: "2.3.1",
    shs: "14.0.1"
  }
}

export default {
  id: "frontier",
  label: "Frontier",
  os: OS.suse15,
  toolchains: toolchains("gnu", "amd"),
  gpu: { label: "ROCm (MI250X, gfx90a)", value: "amd" },

  options: [
    {
      key: "gcc",
      label: "GCC version",
      choices: GCC_VERSIONS
    },
    {
      key: "rocm",
      label: "ROCm version",
      choices: ({ gcc }) => ROCM_FOR_GCC[gcc],
      when: ({ toolchain, gpu }) => toolchain === "amd" || gpu === "amd"
    },
    {
      key: "mpiVersion",
      label: "Cray MPICH",
      choices: ({ gcc, rocm }, { toolchain, gpu }) =>
        toolchain === "gnu" && gpu == "none" ? AVAILABLE_MPI.gcc[gcc] : AVAILABLE_MPI.rocm[rocm],
    }
  ],

  resolve: ({ gcc, rocm, mpiVersion }) => ({
    versions: { 
      gcc,
      rocm,
      mpi: mpiVersion,
      "cray-pmi": CRAY_MPICH_SUBSTACK[mpiVersion]["cray-pmi"],
      "libfabric": CRAY_MPICH_SUBSTACK[mpiVersion]["libfabric"],
      "shs": CRAY_MPICH_SUBSTACK[mpiVersion]["shs"]
    }
  })
};
