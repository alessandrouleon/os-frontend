import {
  Box,
  Button,
  Chip,
  CircularProgress,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import type { SubmitHandler } from "react-hook-form";
import { Controller, useForm } from "react-hook-form";
import DialogContainer from "../../../components/dialog";
import type { ICreateModalProps } from "../../../components/dialog/styles";
import { PhotoModal } from "../../../components/webCam";
import { createServiceOrderChecklist } from "../../../services/serviceOrder";
import { MenuProps } from "../../../utils/helps";
import listOSData from "../../../utils/listOS.json";
import type { IFormCreateServiceOrder } from "../interfaces";
import { FormModal } from "../styles";

const defaultValues: IFormCreateServiceOrder = {
  description: "",
  service_order_number: "",
  issue_date: 0,
  expected_delivery_date: "",
  status: "",
  priority: "",
  name: "",
  common_defects: [],
  accessories: [],
  physical_condition: [],
  tests_performed: [],
};

// Opções de status disponíveis
const statusOptions = [
  { value: "aguardando_diagnostico", label: "Aguardando diagnóstico" },
  { value: "diagnostico_concluido", label: "Diagnóstico concluído" },
  { value: "aguardando_aprovacao", label: "Aguardando aprovação do cliente" },
  { value: "aprovado", label: "Aprovado" },
  { value: "em_reparo", label: "Em reparo" },
  { value: "aguardando_pecas", label: "Aguardando peças" },
  { value: "reparo_concluido", label: "Reparo concluído" },
  { value: "pronto_para_retirada", label: "Pronto para retirada" },
  { value: "entregue", label: "Entregue" },
];

export function CreateServiceOrderModal({
  open,
  setOpen,
  setAlert,
}: ICreateModalProps) {
  const [loading, setLoading] = useState(false);
  const [selectedOS, setSelectedOS] = useState<any>(null);
  const [availableOptions, setAvailableOptions] = useState({
    common_defects: [] as string[],
    accessories: [] as string[],
    physical_condition: [] as string[],
    tests_performed: [] as string[],
  });

  const [openPhotoModal, setOpenPhotoModal] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
    setValue,
    watch,
  } = useForm<IFormCreateServiceOrder>({
    defaultValues,
  });

  const watchServiceOrderNumber = watch("service_order_number");

  useEffect(() => {
    if (watchServiceOrderNumber) {
      const osData = listOSData.service_order_checklist.equipment_types.find(
        (item) => item.service_order_number === watchServiceOrderNumber
      );

      if (osData) {
        setSelectedOS(osData);
        setAvailableOptions({
          common_defects: osData.common_defects || [],
          accessories: osData.accessories || [],
          physical_condition: osData.physical_condition || [],
          tests_performed: osData.tests_performed || [],
        });

        setValue("issue_date", new Date(osData.issue_date).getTime());
        setValue("expected_delivery_date", osData.expected_delivery_date);
        setValue("status", osData.status);
        setValue("priority", osData.priority);
        setValue("name", osData.name);
        
        setValue("common_defects", []);
        setValue("accessories", []);
        setValue("physical_condition", []);
        setValue("tests_performed", []);
      }
    } else {
      setSelectedOS(null);
      setAvailableOptions({
        common_defects: [],
        accessories: [],
        physical_condition: [],
        tests_performed: [],
      });
    }
  }, [watchServiceOrderNumber, setValue]);

  const handleClose = () => {
    setOpen(false);
    reset();
    setSelectedOS(null);
    setCapturedPhoto(null);
  };

  const handleOpenPhotoModal = () => {
    setOpenPhotoModal(true);
  };

  const handleClosePhotoModal = () => {
    setOpenPhotoModal(false);
  };

  const handleChangePhoto = (photo: string | null) => {
    setCapturedPhoto(photo);
  };

  function base64toBlob(base64Data: string, contentType: string = 'image/jpeg'): Blob {
    const byteCharacters = atob(base64Data.split(',')[1]);
    const byteNumbers = new Array(byteCharacters.length).fill(0).map((_, i) => byteCharacters.charCodeAt(i));
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: contentType });
  }

  const onSubmit: SubmitHandler<IFormCreateServiceOrder> = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();

      if (capturedPhoto) {
        const blob = base64toBlob(capturedPhoto, 'image/jpeg');
        const filename = `equipment-${data.service_order_number}-${Date.now()}.jpg`;
        formData.append('image', blob, filename);
      }

      formData.append('name', data.name);
      formData.append('description', data.description);
      formData.append('service_order_number', data.service_order_number);
      formData.append('issue_date', new Date(data.issue_date).toISOString());
      formData.append('expected_delivery_date', data.expected_delivery_date);
      formData.append('status', data.status);
      formData.append('priority', data.priority);

      data.common_defects.forEach(d => formData.append('common_defects[]', d));
      data.accessories.forEach(a => formData.append('accessories[]', a));
      data.physical_condition.forEach(p => formData.append('physical_condition[]', p));
      data.tests_performed.forEach(t => formData.append('tests_performed[]', t));

      const response = await createServiceOrderChecklist(formData as any);

      if (response.status === 201) {
        setOpen(false);
        reset();
        setCapturedPhoto(null);
        setAlert({ open: true, message: "Checklist cadastrado com sucesso.", type: "success" });
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const { message } = error.response.data;
        setAlert({ open: true, message: message || "Erro interno do servidor", type: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogContainer
      open={open}
      title="Checklist de Ordem de Serviço"
      subtitle="Selecione a OS e preencha o checklist antes de enviar."
      maxWidth="lg"
    >
      <FormModal onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormControl fullWidth size="small">
              <InputLabel id="service-order-label">
                Número da Ordem de Serviço
              </InputLabel>
              <Select
                labelId="service-order-label"
                id="service_order_number"
                label="Número da Ordem de Serviço"
                MenuProps={MenuProps}
                {...register("service_order_number", {
                  required: {
                    value: true,
                    message: "🛈 Campo é obrigatório.",
                  },
                })}
                error={!!errors?.service_order_number}
              >
                <MenuItem value="">
                  <em>Selecione a ordem de serviço</em>
                </MenuItem>
                {listOSData.service_order_checklist.equipment_types.map((os) => (
                  <MenuItem key={os.id} value={os.service_order_number}>
                    {os.service_order_number} - {os.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.service_order_number && (
                <Typography color="error" fontSize="0.7rem" ml={1} mt={0.2}>
                  {errors.service_order_number.message}
                </Typography>
              )}
            </FormControl>
          </Grid>

          {selectedOS && (
            <>
              <Grid item xs={6}>
                <TextField
                  id="name"
                  label="Equipamento"
                  size="small"
                  fullWidth
                  disabled
                  {...register("name")}
                />
              </Grid>

              {/* STATUS AGORA É SELECIONÁVEL */}
              <Grid item xs={6}>
                <FormControl fullWidth size="small">
                  <InputLabel id="status-label">Status</InputLabel>
                  <Controller
                    name="status"
                    control={control}
                    rules={{
                      required: {
                        value: true,
                        message: "🛈 Selecione um status.",
                      },
                    }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        labelId="status-label"
                        label="Status"
                        MenuProps={MenuProps}
                        error={!!errors?.status}
                      >
                        {statusOptions.map((option) => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.status && (
                    <Typography color="error" fontSize="0.7rem" ml={1} mt={0.2}>
                      {errors.status.message}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={6}>
                <TextField
                  id="priority"
                  label="Prioridade"
                  size="small"
                  fullWidth
                  disabled
                  {...register("priority")}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  id="expected_delivery_date"
                  label="Data de Entrega Prevista"
                  size="small"
                  fullWidth
                  disabled
                  {...register("expected_delivery_date")}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  id="description"
                  label="Descrição da Atividade"
                  size="small"
                  fullWidth
                  {...register("description")}
                />
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth size="small">
                  <InputLabel id="common-defects-label">
                    Defeitos Identificados
                  </InputLabel>
                  <Controller
                    name="common_defects"
                    control={control}
                    rules={{
                      required: {
                        value: true,
                        message: "🛈 Selecione pelo menos um defeito.",
                      },
                    }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        labelId="common-defects-label"
                        multiple
                        label="Defeitos Identificados"
                        MenuProps={MenuProps}
                        renderValue={(selected) => (
                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                            {(selected as string[]).map((value) => (
                              <Chip key={value} label={value} size="small" />
                            ))}
                          </Box>
                        )}
                        error={!!errors?.common_defects}
                      >
                        {availableOptions.common_defects.map((defect) => (
                          <MenuItem key={defect} value={defect}>
                            {defect}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.common_defects && (
                    <Typography color="error" fontSize="0.7rem" ml={1} mt={0.2}>
                      {errors.common_defects.message}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth size="small">
                  <InputLabel id="accessories-label">Acessórios</InputLabel>
                  <Controller
                    name="accessories"
                    control={control}
                    rules={{
                      required: {
                        value: true,
                        message: "🛈 Selecione os acessórios.",
                      },
                    }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        labelId="accessories-label"
                        multiple
                        label="Acessórios"
                        MenuProps={MenuProps}
                        renderValue={(selected) => (
                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                            {(selected as string[]).map((value) => (
                              <Chip key={value} label={value} size="small" />
                            ))}
                          </Box>
                        )}
                        error={!!errors?.accessories}
                      >
                        {availableOptions.accessories.map((accessory) => (
                          <MenuItem key={accessory} value={accessory}>
                            {accessory}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.accessories && (
                    <Typography color="error" fontSize="0.7rem" ml={1} mt={0.2}>
                      {errors.accessories.message}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth size="small">
                  <InputLabel id="physical-condition-label">
                    Condição Física
                  </InputLabel>
                  <Controller
                    name="physical_condition"
                    control={control}
                    rules={{
                      required: {
                        value: true,
                        message: "🛈 Selecione a condição física.",
                      },
                    }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        labelId="physical-condition-label"
                        multiple
                        label="Condição Física"
                        MenuProps={MenuProps}
                        renderValue={(selected) => (
                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                            {(selected as string[]).map((value) => (
                              <Chip key={value} label={value} size="small" />
                            ))}
                          </Box>
                        )}
                        error={!!errors?.physical_condition}
                      >
                        {availableOptions.physical_condition.map((condition) => (
                          <MenuItem key={condition} value={condition}>
                            {condition}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  {errors.physical_condition && (
                    <Typography color="error" fontSize="0.7rem" ml={1} mt={0.2}>
                      {errors.physical_condition.message}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              {availableOptions.tests_performed.length > 0 && (
                <Grid item xs={12}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="tests-performed-label">
                      Testes Realizados
                    </InputLabel>
                    <Controller
                      name="tests_performed"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          labelId="tests-performed-label"
                          multiple
                          label="Testes Realizados"
                          MenuProps={MenuProps}
                          renderValue={(selected) => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                              {(selected as string[]).map((value) => (
                                <Chip key={value} label={value} size="small" />
                              ))}
                            </Box>
                          )}
                        >
                          {availableOptions.tests_performed.map((test) => (
                            <MenuItem key={test} value={test}>
                              {test}
                            </MenuItem>
                          ))}
                        </Select>
                      )}
                    />
                  </FormControl>
                </Grid>
              )}

              <Grid item xs={12}>
                <Button 
                  variant="outlined" 
                  fullWidth
                  onClick={handleOpenPhotoModal}
                  sx={{ mt: 1 }}
                >
                  📷 Tirar Foto do Equipamento
                </Button>
                
                {capturedPhoto && (
                  <Box mt={2}>
                    <Typography variant="caption" color="success.main" sx={{ display: 'block', mb: 1 }}>
                      ✓ Foto capturada com sucesso
                    </Typography>
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        justifyContent: 'center',
                        border: '2px solid #e0e0e0',
                        borderRadius: '8px',
                        padding: '8px',
                        backgroundColor: '#f5f5f5'
                      }}
                    >
                      <img 
                        src={capturedPhoto} 
                        alt="Foto capturada" 
                        style={{ 
                          width: '100%', 
                          maxWidth: '300px', 
                          borderRadius: '8px' 
                        }}
                      />
                    </Box>
                  </Box>
                )}
              </Grid>

              <PhotoModal 
                open={openPhotoModal}
                handleClose={handleClosePhotoModal}
                changePhotoNewVisitant={handleChangePhoto}
              />
            </>
          )}
        </Grid>

        <Box
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "2rem",
          }}
        >
          <Button onClick={handleClose}>Cancelar</Button>
          <Button
            disabled={loading || !selectedOS}
            sx={{ ml: 2 }}
            variant="contained"
            type="submit"
          >
            {loading ? (
              <>
                <CircularProgress size={24} sx={{ mr: 1 }} />
                Enviando...
              </>
            ) : (
              "Enviar Checklist"
            )}
          </Button>
        </Box>
      </FormModal>
    </DialogContainer>
  );
}